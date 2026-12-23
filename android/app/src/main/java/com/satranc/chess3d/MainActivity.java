package com.satranc.chess3d;

import android.app.Activity;
import android.content.pm.ApplicationInfo;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.SystemClock;
import android.util.Log;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.ConsoleMessage;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;
import androidx.webkit.WebViewAssetLoader;
import java.io.ByteArrayInputStream;
import java.util.Collections;

public class MainActivity extends Activity {
    private static final String TAG = "Satranc3D";
    private static final String HOST = "appassets.androidplatform.net";
    private static final String HOME = "https://" + HOST + "/www/index.html";
    private WebView web;
    private long lastBack, firstCrash;
    private int crashes;

    @Override
    protected void onCreate(Bundle saved) {
        super.onCreate(saved);
        if (Build.VERSION.SDK_INT >= 28) { // çentikli ekranlarda da tam ekran
            WindowManager.LayoutParams lp = getWindow().getAttributes();
            lp.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
            getWindow().setAttributes(lp);
        }
        if (Build.VERSION.SDK_INT >= 33)
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(0, this::handleBack);
        createWebView();
    }

    private void createWebView() {
        // Oyun dosyaları APK içinden https://appassets.androidplatform.net/ adresiyle sunulur,
        // böylece ES modülleri ve Web Worker normal bir sitedeki gibi çalışır.
        final WebViewAssetLoader loader = new WebViewAssetLoader.Builder()
                .addPathHandler("/", new WebViewAssetLoader.AssetsPathHandler(this))
                .build();
        boolean debug = (getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0;
        WebView.setWebContentsDebuggingEnabled(debug);
        web = new WebView(this);
        web.setBackgroundColor(0xFF12100E);
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setHapticFeedbackEnabled(false);
        web.setOnLongClickListener(v -> true); // uzun basınca metin seçimi açılmasın
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);          // ayarlar ve yarım kalan oyun
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setGeolocationEnabled(false);
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        s.setSupportZoom(false);
        s.setTextZoom(100);                    // sistem yazı boyutu arayüzü taşırmasın
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onConsoleMessage(ConsoleMessage m) {
                if (m.messageLevel() == ConsoleMessage.MessageLevel.ERROR)
                    Log.e(TAG, m.message() + " (" + m.sourceId() + ":" + m.lineNumber() + ")");
                return !debug;
            }
        });
        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if (!HOST.equals(u.getHost())) // dışarıya hiçbir istek çıkmaz
                    return "blob".equals(u.getScheme()) || "data".equals(u.getScheme()) ? null : blocked();
                String p = u.getPath();
                if (p == null || !p.startsWith("/www/")) return blocked();
                WebResourceResponse res = loader.shouldInterceptRequest(u);
                return res != null ? res : blocked();
            }
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                return !HOST.equals(r.getUrl().getHost());
            }
            @Override
            public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
                // Bellek azalınca sistem çizim sürecini kapatabilir: uygulama çökmesin, oyun kayıttan sürsün.
                Log.e(TAG, "WebView süreci kapandı, yeniden kuruluyor");
                destroyWebView();
                long now = SystemClock.elapsedRealtime();
                if (now - firstCrash > 120000) { firstCrash = now; crashes = 0; }
                if (++crashes <= 3) createWebView();
                else { // sürekli kapanıyorsa sonsuz döngüye girme
                    Toast.makeText(MainActivity.this, "3D görünüm açılamıyor. Android System WebView uygulamasını güncelleyip yeniden deneyin.", Toast.LENGTH_LONG).show();
                    finish();
                }
                return true;
            }
        });
        setContentView(web);
        hideBars();
        web.loadUrl(HOME);
    }

    private static WebResourceResponse blocked() {
        return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found",
                Collections.emptyMap(), new ByteArrayInputStream(new byte[0]));
    }

    private void destroyWebView() {
        if (web == null) return;
        ViewGroup parent = (ViewGroup) web.getParent();
        if (parent != null) parent.removeView(web);
        web.destroy();
        web = null;
    }

    private void hideBars() {
        if (Build.VERSION.SDK_INT >= 30) {
            WindowInsetsController c = getWindow().getInsetsController();
            if (c != null) {
                c.hide(WindowInsets.Type.systemBars());
                c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            }
        } else {
            getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_FULLSCREEN
                    | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                    | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                    | View.SYSTEM_UI_FLAG_LAYOUT_STABLE);
        }
    }

    /** Geri tuşu: önce açık pencereyi kapatır, yoksa iki kez basınca çıkar (oyun kayıtlıdır). */
    private void handleBack() {
        if (web == null) { finish(); return; }
        web.evaluateJavascript("!!(window.__back&&window.__back())", handled -> {
            if ("true".equals(handled)) return;
            long now = SystemClock.elapsedRealtime();
            if (now - lastBack < 2500) finish();
            else {
                lastBack = now;
                Toast.makeText(this, "Çıkmak için tekrar basın. Oyununuz kaydedilir.", Toast.LENGTH_SHORT).show();
            }
        });
    }

    @SuppressWarnings("deprecation")
    @Override public void onBackPressed() { handleBack(); }
    @Override public void onWindowFocusChanged(boolean f) { super.onWindowFocusChanged(f); if (f) hideBars(); }
    @Override protected void onPause() { super.onPause(); if (web != null) web.onPause(); }
    @Override protected void onResume() { super.onResume(); if (web != null) { web.resumeTimers(); web.onResume(); } }
    // Zamanlayıcılar onStop'ta durur: sayfa önce "gizlendi" bildirimini alıp oyunu kaydedebilsin.
    @Override protected void onStop() { super.onStop(); if (web != null) web.pauseTimers(); }
    @Override protected void onDestroy() { destroyWebView(); super.onDestroy(); }
}
