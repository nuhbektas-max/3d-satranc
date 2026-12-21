// aiWorker içindeki hamle seçme fonksiyonunun düzeltilmiş hâli.
// Mevcut dosyadaki şu yardımcıları kullanır (sizin kodunuzda adları farklı olabilir):
//   evaluate(chess)            -> statik değerlendirme (beyaz lehine +)
//   moveOrderScore(move)       -> hamle sıralama puanı (MVV-LVA, terfi, şah)
//   minimax(chess, depth, alpha, beta, maximizing) -> alfa-beta arama
//   quiescence(...)            -> sadece alma hamleleri araması
//   deadline, nodeCount        -> modül düzeyindeki süre/sayaç değişkenleri
import { Chess, Move } from 'chess.js';

// YENİ: arama süresi dolunca true olur; yarıda kalan derinliğin sonuçları atılır.
let aborted = false;

// minimax() içinde süre kontrolünü şöyle değiştirin:
//   if (aborted || (++nodeCount % 1024 === 0 && Date.now() > deadline)) { aborted = true; return evaluate(chess); }
// quiescence() içinde:
//   if (depth <= 0) return standPat;
//   if (Date.now() > deadline) { aborted = true; return standPat; }
// evaluatePosition() ve analyzeGame() içinde deadline ayarlanan her yerde: aborted = false;

export function computeMove(fen: string, level: number) {
  const chess = new Chess(fen);
  let moves: Move[] = chess.moves({ verbose: true });
  if (moves.length === 0) return null;

  const lv = Math.max(1, Math.min(20, Math.round(level)));
  const maxDepth = lv <= 3 ? 1 : lv <= 8 ? 2 : lv <= 14 ? 3 : 4;
  const budgetMs = lv <= 5 ? 350 : lv <= 12 ? 900 : 1600;
  // Hata payı (santipiyon): seviye 1 ≈ 150, seviye 7 ≈ 43, seviye 14+ = 0
  const margin = lv >= 14 ? 0 : Math.round(Math.pow((14 - lv) / 13, 2) * 150);
  const white = chess.turn() === 'w';

  deadline = Date.now() + budgetMs;
  nodeCount = 0;
  aborted = false;
  moves.sort((a, b) => moveOrderScore(b) - moveOrderScore(a));

  type Scored = { move: Move; score: number };
  let completed: Scored[] | null = null; // son TAMAMLANAN derinliğin sonuçları

  // İteratif derinleştirme
  for (let depth = 1; depth <= maxDepth; depth++) {
    const results: Scored[] = [];
    let best = white ? -Infinity : Infinity;
    for (const m of moves) {
      chess.move(m);
      // Pencere en iyi puanın "margin" kadar altını da kapsar; böylece
      // en iyiye yakın hamlelerin GERÇEK puanı hesaplanır.
      const alpha = white ? best - margin - 1 : -Infinity;
      const beta = white ? Infinity : best + margin + 1;
      const score = minimax(chess, depth - 1, alpha, beta, !white);
      chess.undo();
      if (aborted) break;
      results.push({ move: m, score });
      if (white ? score > best : score < best) best = score;
    }
    if (aborted && (completed || results.length === 0)) break; // yarım derinliği at
    results.sort((a, b) => (white ? b.score - a.score : a.score - b.score));
    completed = results;
    // Bir sonraki derinlikte en iyi hamleler önce aransın
    moves = [...results.map(r => r.move), ...moves.filter(m => !results.some(r => r.move === m))];
    if (aborted || Math.abs(results[0].score) > 90000) break; // süre bitti / mat bulundu
  }

  if (!completed || completed.length === 0) completed = [{ move: moves[0], score: 0 }];

  // Rastgelelik SADECE burada: en iyiye "margin" kadar yakın hamleler arasından seç.
  // (Eski kod gürültüyü alfa-beta sınırlarına ekliyordu; sınırlar yukarı kayıyor ve
  //  sıralamada sona kalan h5/g5 gibi hamleler seçiliyordu.)
  const top = completed[0].score;
  const pool = margin > 0 ? completed.filter(r => Math.abs(r.score - top) <= margin) : [completed[0]];
  const pick = pool[Math.floor(Math.random() * pool.length)];

  return {
    from: pick.move.from,
    to: pick.move.to,
    promotion: pick.move.promotion || undefined,
    san: pick.move.san,
    score: Math.round(pick.score),
  };
}
