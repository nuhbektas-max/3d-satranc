(function(){function e(e){return e===null?{variations:[]}:{comment:e,variations:[]}}function t(e,t,n,r,i){let a={move:e,variations:i};return t&&(a.suffix=t),n&&(a.nag=n),r!==null&&(a.comment=r),a}function n(...e){let[t,...n]=e,r=t;for(let e of n)e!==null&&(r.variations=[e,...e.variations],e.variations=[],r=e);return t}function r(e,t){if(t.marker&&t.marker.comment){let e=t.root;for(;;){let n=e.variations[0];if(!n){e.comment=t.marker.comment;break}e=n}}return{headers:e,root:t.root,result:(t.marker&&t.marker.result)??void 0}}function i(e,t,n,r){var a=Error.call(this,e);return Object.setPrototypeOf&&Object.setPrototypeOf(a,i.prototype),a.expected=t,a.found=n,a.location=r,a.name=`SyntaxError`,a}(function(e,t){function n(){this.constructor=e}n.prototype=t.prototype,e.prototype=new n})(i,Error);function a(e,t,n){return n||=` `,e.length>t?e:(t-=e.length,n+=n.repeat(t),e+n.slice(0,t))}i.prototype.format=function(e){var t=`Error: `+this.message;if(this.location){for(var n=null,r=0;r<e.length;r++)if(e[r].source===this.location.source){n=e[r].text.split(/\r\n|\n|\r/g);break}var i=this.location.start,o=this.location.source&&typeof this.location.source.offset==`function`?this.location.source.offset(i):i,s=this.location.source+`:`+o.line+`:`+o.column;if(n){var c=this.location.end,l=a(``,o.line.toString().length,` `),u=n[i.line-1],d=(i.line===c.line?c.column:u.length+1)-i.column||1;t+=`
 --> `+s+`
`+l+` |
`+o.line+` | `+u+`
`+l+` | `+a(``,i.column-1,` `)+a(``,d,`^`)}else t+=`
 at `+s}return t},i.buildMessage=function(e,t){var n={literal:function(e){return`"`+i(e.text)+`"`},class:function(e){var t=e.parts.map(function(e){return Array.isArray(e)?a(e[0])+`-`+a(e[1]):a(e)});return`[`+(e.inverted?`^`:``)+t.join(``)+`]`},any:function(){return`any character`},end:function(){return`end of input`},other:function(e){return e.description}};function r(e){return e.charCodeAt(0).toString(16).toUpperCase()}function i(e){return e.replace(/\\/g,`\\\\`).replace(/"/g,`\\"`).replace(/\0/g,`\\0`).replace(/\t/g,`\\t`).replace(/\n/g,`\\n`).replace(/\r/g,`\\r`).replace(/[\x00-\x0F]/g,function(e){return`\\x0`+r(e)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(e){return`\\x`+r(e)})}function a(e){return e.replace(/\\/g,`\\\\`).replace(/\]/g,`\\]`).replace(/\^/g,`\\^`).replace(/-/g,`\\-`).replace(/\0/g,`\\0`).replace(/\t/g,`\\t`).replace(/\n/g,`\\n`).replace(/\r/g,`\\r`).replace(/[\x00-\x0F]/g,function(e){return`\\x0`+r(e)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(e){return`\\x`+r(e)})}function o(e){return n[e.type](e)}return`Expected `+function(e){var t=e.map(o),n,r;if(t.sort(),t.length>0){for(r=n=1;n<t.length;n++)t[n-1]!==t[n]&&(t[r]=t[n],r++);t.length=r}switch(t.length){case 1:return t[0];case 2:return t[0]+` or `+t[1];default:return t.slice(0,-1).join(`, `)+`, or `+t[t.length-1]}}(e)+` but `+function(e){return e?`"`+i(e)+`"`:`end of input`}(t)+` found.`};function o(a,o){o=o===void 0?{}:o;var s={},c=o.grammarSource,l={pgn:ni},u=ni,d=`[`,f=`"`,p=`]`,m=`.`,h=`O-O-O`,g=`O-O`,_=`0-0-0`,v=`0-0`,y=`$`,ee=`{`,te=`}`,b=`;`,x=`(`,ne=`)`,re=`1-0`,ie=`0-1`,S=`1/2-1/2`,C=`*`,w=/^[a-zA-Z]/,T=/^[^"]/,E=/^[0-9]/,D=/^[.]/,O=/^[a-zA-Z1-8\-=]/,k=/^[+#]/,A=/^[!?]/,j=/^[^}]/,ae=/^[^\r\n]/,oe=/^[ \t\r\n]/,M=Z(`tag pair`),se=Y(`[`,!1),N=Y(`"`,!1),P=Y(`]`,!1),F=Z(`tag name`),I=X([[`a`,`z`],[`A`,`Z`]],!1,!1),L=Z(`tag value`),R=X([`"`],!0,!1),z=Z(`move number`),B=X([[`0`,`9`]],!1,!1),V=Y(`.`,!1),H=X([`.`],!1,!1),ce=Z(`standard algebraic notation`),le=Y(`O-O-O`,!1),ue=Y(`O-O`,!1),de=Y(`0-0-0`,!1),et=Y(`0-0`,!1),tt=X([[`a`,`z`],[`A`,`Z`],[`1`,`8`],`-`,`=`],!1,!1),nt=X([`+`,`#`],!1,!1),rt=Z(`suffix annotation`),it=X([`!`,`?`],!1,!1),at=Z(`NAG`),ot=Y(`$`,!1),st=Z(`brace comment`),ct=Y(`{`,!1),lt=X([`}`],!0,!1),ut=Y(`}`,!1),dt=Z(`rest of line comment`),en=Y(`;`,!1),tn=X([`\r`,`
`],!0,!1),nn=Z(`variation`),rn=Y(`(`,!1),an=Y(`)`,!1),on=Z(`game termination marker`),sn=Y(`1-0`,!1),cn=Y(`0-1`,!1),ln=Y(`1/2-1/2`,!1),un=Y(`*`,!1),dn=Z(`whitespace`),er=X([` `,`	`,`\r`,`
`],!1,!1),tr=function(e,t){return r(e,t)},nr=function(e){return Object.fromEntries(e)},rr=function(e,t){return[e,t]},ir=function(e,t){return{root:e,marker:t}},ar=function(t,r){return n(e(t),...r.flat())},or=function(e,n,r,i,a){return t(e,n,r,i,a)},sr=function(e){return e},cr=function(e){return e.replace(/[\r\n]+/g,` `)},lr=function(e){return e.trim()},ur=function(e){return e},dr=function(e,t){return{result:e,comment:t}},U=o.peg$currPos|0,W=[{line:1,column:1}],G=U,K=o.peg$maxFailExpected||[],q=o.peg$silentFails|0,J;if(o.startRule){if(!(o.startRule in l))throw Error(`Can't start parsing from rule "`+o.startRule+`".`);u=l[o.startRule]}function Y(e,t){return{type:`literal`,text:e,ignoreCase:t}}function X(e,t,n){return{type:`class`,parts:e,inverted:t,ignoreCase:n}}function Z(e){return{type:`other`,description:e}}function ei(e){var t=W[e],n;if(t)return t;if(e>=W.length)n=W.length-1;else for(n=e;!W[--n];);for(t=W[n],t={line:t.line,column:t.column};n<e;)a.charCodeAt(n)===10?(t.line++,t.column=1):t.column++,n++;return W[e]=t,t}function ti(e,t,n){var r=ei(e),i=ei(t);return{source:c,start:{offset:e,line:r.line,column:r.column},end:{offset:t,line:i.line,column:i.column}}}function Q(e){U<G||(U>G&&(G=U,K=[]),K.push(e))}function ni(){return tr(ri(),si())}function ri(){for(var e=[],t=ii();t!==s;)e.push(t),t=ii();return t=$(),nr(e)}function ii(){var e,t,n,r,i,o,c;return q++,e=U,$(),a.charCodeAt(U)===91?(t=d,U++):(t=s,q===0&&Q(se)),t===s?(U=e,e=s):($(),(n=ai())===s?(U=e,e=s):($(),a.charCodeAt(U)===34?(r=f,U++):(r=s,q===0&&Q(N)),r===s?(U=e,e=s):(i=oi(),a.charCodeAt(U)===34?(o=f,U++):(o=s,q===0&&Q(N)),o===s?(U=e,e=s):($(),a.charCodeAt(U)===93?(c=p,U++):(c=s,q===0&&Q(P)),c===s?(U=e,e=s):e=rr(n,i))))),q--,e===s&&q===0&&Q(M),e}function ai(){var e,t,n;if(q++,e=U,t=[],n=a.charAt(U),w.test(n)?U++:(n=s,q===0&&Q(I)),n!==s)for(;n!==s;)t.push(n),n=a.charAt(U),w.test(n)?U++:(n=s,q===0&&Q(I));else t=s;return e=t===s?t:a.substring(e,U),q--,e===s&&(t=s,q===0&&Q(F)),e}function oi(){var e,t,n;for(q++,e=U,t=[],n=a.charAt(U),T.test(n)?U++:(n=s,q===0&&Q(R));n!==s;)t.push(n),n=a.charAt(U),T.test(n)?U++:(n=s,q===0&&Q(R));return e=a.substring(e,U),q--,t=s,q===0&&Q(L),e}function si(){var e=ci(),t;return $(),(t=oa())===s&&(t=null),$(),ir(e,t)}function ci(){var e=na(),t,n;for(e===s&&(e=null),t=[],n=li();n!==s;)t.push(n),n=li();return ar(e,t)}function li(){var e=U,t,n,r,i,a,o,c;if($(),ui(),$(),(t=di())!==s){for((n=ea())===s&&(n=null),r=[],i=ta();i!==s;)r.push(i),i=ta();for(i=$(),(a=na())===s&&(a=null),o=[],c=aa();c!==s;)o.push(c),c=aa();e=or(t,n,r,a,o)}else U=e,e=s;return e}function ui(){var e,t,n,r,i,o;for(q++,e=U,t=[],n=a.charAt(U),E.test(n)?U++:(n=s,q===0&&Q(B));n!==s;)t.push(n),n=a.charAt(U),E.test(n)?U++:(n=s,q===0&&Q(B));if(a.charCodeAt(U)===46?(n=m,U++):(n=s,q===0&&Q(V)),n!==s){for(r=$(),i=[],o=a.charAt(U),D.test(o)?U++:(o=s,q===0&&Q(H));o!==s;)i.push(o),o=a.charAt(U),D.test(o)?U++:(o=s,q===0&&Q(H));e=t=[t,n,r,i]}else U=e,e=s;return q--,e===s&&(t=s,q===0&&Q(z)),e}function di(){var e,t,n,r,i,o;if(q++,t=e=U,a.substr(U,5)===h?(n=h,U+=5):(n=s,q===0&&Q(le)),n===s&&(a.substr(U,3)===g?(n=g,U+=3):(n=s,q===0&&Q(ue)),n===s&&(a.substr(U,5)===_?(n=_,U+=5):(n=s,q===0&&Q(de)),n===s&&(a.substr(U,3)===v?(n=v,U+=3):(n=s,q===0&&Q(et)),n===s)))){if(n=U,r=a.charAt(U),w.test(r)?U++:(r=s,q===0&&Q(I)),r!==s){if(i=[],o=a.charAt(U),O.test(o)?U++:(o=s,q===0&&Q(tt)),o!==s)for(;o!==s;)i.push(o),o=a.charAt(U),O.test(o)?U++:(o=s,q===0&&Q(tt));else i=s;i===s?(U=n,n=s):n=r=[r,i]}else U=n,n=s}return n===s?(U=t,t=s):(r=a.charAt(U),k.test(r)?U++:(r=s,q===0&&Q(nt)),r===s&&(r=null),t=n=[n,r]),e=t===s?t:a.substring(e,U),q--,e===s&&(t=s,q===0&&Q(ce)),e}function ea(){var e,t,n;for(q++,e=U,t=[],n=a.charAt(U),A.test(n)?U++:(n=s,q===0&&Q(it));n!==s;)t.push(n),t.length>=2?n=s:(n=a.charAt(U),A.test(n)?U++:(n=s,q===0&&Q(it)));return t.length<1?(U=e,e=s):e=t,q--,e===s&&(t=s,q===0&&Q(rt)),e}function ta(){var e,t,n,r,i;if(q++,e=U,$(),a.charCodeAt(U)===36?(t=y,U++):(t=s,q===0&&Q(ot)),t!==s){if(n=U,r=[],i=a.charAt(U),E.test(i)?U++:(i=s,q===0&&Q(B)),i!==s)for(;i!==s;)r.push(i),i=a.charAt(U),E.test(i)?U++:(i=s,q===0&&Q(B));else r=s;(n=r===s?r:a.substring(n,U))===s?(U=e,e=s):e=sr(n)}else U=e,e=s;return q--,e===s&&q===0&&Q(at),e}function na(){var e=ra();return e===s&&(e=ia()),e}function ra(){var e,t,n,r,i;if(q++,e=U,a.charCodeAt(U)===123?(t=ee,U++):(t=s,q===0&&Q(ct)),t!==s){for(n=U,r=[],i=a.charAt(U),j.test(i)?U++:(i=s,q===0&&Q(lt));i!==s;)r.push(i),i=a.charAt(U),j.test(i)?U++:(i=s,q===0&&Q(lt));n=a.substring(n,U),a.charCodeAt(U)===125?(r=te,U++):(r=s,q===0&&Q(ut)),r===s?(U=e,e=s):e=cr(n)}else U=e,e=s;return q--,e===s&&(t=s,q===0&&Q(st)),e}function ia(){var e,t,n,r,i;if(q++,e=U,a.charCodeAt(U)===59?(t=b,U++):(t=s,q===0&&Q(en)),t!==s){for(n=U,r=[],i=a.charAt(U),ae.test(i)?U++:(i=s,q===0&&Q(tn));i!==s;)r.push(i),i=a.charAt(U),ae.test(i)?U++:(i=s,q===0&&Q(tn));n=a.substring(n,U),e=lr(n)}else U=e,e=s;return q--,e===s&&(t=s,q===0&&Q(dt)),e}function aa(){var e,t,n,r;return q++,e=U,$(),a.charCodeAt(U)===40?(t=x,U++):(t=s,q===0&&Q(rn)),t===s||(n=ci())===s?(U=e,e=s):($(),a.charCodeAt(U)===41?(r=ne,U++):(r=s,q===0&&Q(an)),r===s?(U=e,e=s):e=ur(n)),q--,e===s&&q===0&&Q(nn),e}function oa(){var e,t,n;return q++,e=U,a.substr(U,3)===re?(t=re,U+=3):(t=s,q===0&&Q(sn)),t===s&&(a.substr(U,3)===ie?(t=ie,U+=3):(t=s,q===0&&Q(cn)),t===s&&(a.substr(U,7)===S?(t=S,U+=7):(t=s,q===0&&Q(ln)),t===s&&(a.charCodeAt(U)===42?(t=C,U++):(t=s,q===0&&Q(un))))),t===s?(U=e,e=s):($(),(n=na())===s&&(n=null),e=dr(t,n)),q--,e===s&&(t=s,q===0&&Q(on)),e}function $(){var e,t;for(q++,e=[],t=a.charAt(U),oe.test(t)?U++:(t=s,q===0&&Q(er));t!==s;)e.push(t),t=a.charAt(U),oe.test(t)?U++:(t=s,q===0&&Q(er));return q--,t=s,q===0&&Q(dn),e}if(J=u(),o.peg$library)return{peg$result:J,peg$currPos:U,peg$FAILED:s,peg$maxFailExpected:K,peg$maxFailPos:G};if(J!==s&&U===a.length)return J;throw J!==s&&U<a.length&&Q({type:`end`}),function(e,t,n){return new i(i.buildMessage(e,t),e,t,n)}(K,G<a.length?a.charAt(G):null,G<a.length?ti(G,G+1):ti(G,G))}
/**
* @license
* Copyright (c) 2025, Jeff Hlywa (jhlywa@gmail.com)
* All rights reserved.
*
* Redistribution and use in source and binary forms, with or without
* modification, are permitted provided that the following conditions are met:
*
* 1. Redistributions of source code must retain the above copyright notice,
*    this list of conditions and the following disclaimer.
* 2. Redistributions in binary form must reproduce the above copyright notice,
*    this list of conditions and the following disclaimer in the documentation
*    and/or other materials provided with the distribution.
*
* THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
* AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
* IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
* ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
* LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
* CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
* SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
* INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
* CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
* ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE
* POSSIBILITY OF SUCH DAMAGE.
*/
let s=18446744073709551615n;function c(e,t){return(e<<t|e>>64n-t)&18446744073709551615n}function l(e,t){return e*t&s}let u=function(e){return function(){let t=BigInt(e&s),n=BigInt(e>>64n&s),r=l(c(l(t,5n),7n),9n);return n^=t,t=(c(t,24n)^n^n<<16n)&s,n=c(n,37n),e=n<<64n|t,r}}(214711438343225530594246349426526445598n),d=Array.from({length:2},()=>Array.from({length:6},()=>Array.from({length:128},()=>u()))),f=Array.from({length:8},()=>u()),p=Array.from({length:16},()=>u()),m=u(),h=`rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1`;var g=class{color;from;to;piece;captured;promotion;flags;san;lan;before;after;constructor(e,t){let{color:n,piece:r,from:i,to:a,flags:o,captured:s,promotion:c}=t,l=A(i),u=A(a);this.color=n,this.piece=r,this.from=l,this.to=u,this.san=e._moveToSan(t,e._moves({legal:!0})),this.lan=l+u,this.before=e.fen(),e._makeMove(t),this.after=e.fen(),e._undoMove(),this.flags=``;for(let e in v)v[e]&o&&(this.flags+=_[e]);s&&(this.captured=s),c&&(this.promotion=c,this.lan+=c)}isCapture(){return this.flags.indexOf(_.CAPTURE)>-1}isPromotion(){return this.flags.indexOf(_.PROMOTION)>-1}isEnPassant(){return this.flags.indexOf(_.EP_CAPTURE)>-1}isKingsideCastle(){return this.flags.indexOf(_.KSIDE_CASTLE)>-1}isQueensideCastle(){return this.flags.indexOf(_.QSIDE_CASTLE)>-1}isBigPawn(){return this.flags.indexOf(_.BIG_PAWN)>-1}};let _={NORMAL:`n`,CAPTURE:`c`,BIG_PAWN:`b`,EP_CAPTURE:`e`,PROMOTION:`p`,KSIDE_CASTLE:`k`,QSIDE_CASTLE:`q`,NULL_MOVE:`-`},v={NORMAL:1,CAPTURE:2,BIG_PAWN:4,EP_CAPTURE:8,PROMOTION:16,KSIDE_CASTLE:32,QSIDE_CASTLE:64,NULL_MOVE:128},y={Event:`?`,Site:`?`,Date:`????.??.??`,Round:`?`,White:`?`,Black:`?`,Result:`*`},ee={WhiteTitle:null,BlackTitle:null,WhiteElo:null,BlackElo:null,WhiteUSCF:null,BlackUSCF:null,WhiteNA:null,BlackNA:null,WhiteType:null,BlackType:null,EventDate:null,EventSponsor:null,Section:null,Stage:null,Board:null,Opening:null,Variation:null,SubVariation:null,ECO:null,NIC:null,Time:null,UTCTime:null,UTCDate:null,TimeControl:null,SetUp:null,FEN:null,Termination:null,Annotator:null,Mode:null,PlyCount:null},te={...y,...ee},b={a8:0,b8:1,c8:2,d8:3,e8:4,f8:5,g8:6,h8:7,a7:16,b7:17,c7:18,d7:19,e7:20,f7:21,g7:22,h7:23,a6:32,b6:33,c6:34,d6:35,e6:36,f6:37,g6:38,h6:39,a5:48,b5:49,c5:50,d5:51,e5:52,f5:53,g5:54,h5:55,a4:64,b4:65,c4:66,d4:67,e4:68,f4:69,g4:70,h4:71,a3:80,b3:81,c3:82,d3:83,e3:84,f3:85,g3:86,h3:87,a2:96,b2:97,c2:98,d2:99,e2:100,f2:101,g2:102,h2:103,a1:112,b1:113,c1:114,d1:115,e1:116,f1:117,g1:118,h1:119},x={b:[16,32,17,15],w:[-16,-32,-17,-15]},ne={n:[-18,-33,-31,-14,18,33,31,14],b:[-17,-15,17,15],r:[-16,1,16,-1],q:[-17,-16,-15,1,17,16,15,-1],k:[-17,-16,-15,1,17,16,15,-1]},re=[20,0,0,0,0,0,0,24,0,0,0,0,0,0,20,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,24,24,24,24,24,24,56,0,56,24,24,24,24,24,24,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,20,0,0,0,0,0,0,24,0,0,0,0,0,0,20],ie=[17,0,0,0,0,0,0,16,0,0,0,0,0,0,15,0,0,17,0,0,0,0,0,16,0,0,0,0,0,15,0,0,0,0,17,0,0,0,0,16,0,0,0,0,15,0,0,0,0,0,0,17,0,0,0,16,0,0,0,15,0,0,0,0,0,0,0,0,17,0,0,16,0,0,15,0,0,0,0,0,0,0,0,0,0,17,0,16,0,15,0,0,0,0,0,0,0,0,0,0,0,0,17,16,15,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-15,-16,-17,0,0,0,0,0,0,0,0,0,0,0,0,-15,0,-16,0,-17,0,0,0,0,0,0,0,0,0,0,-15,0,0,-16,0,0,-17,0,0,0,0,0,0,0,0,-15,0,0,0,-16,0,0,0,-17,0,0,0,0,0,0,-15,0,0,0,0,-16,0,0,0,0,-17,0,0,0,0,-15,0,0,0,0,0,-16,0,0,0,0,0,-17,0,0,-15,0,0,0,0,0,0,-16,0,0,0,0,0,0,-17],S={p:1,n:2,b:4,r:8,q:16,k:32},C=[`n`,`b`,`r`,`q`],w={k:v.KSIDE_CASTLE,q:v.QSIDE_CASTLE},T={w:[{square:b.a1,flag:v.QSIDE_CASTLE},{square:b.h1,flag:v.KSIDE_CASTLE}],b:[{square:b.a8,flag:v.QSIDE_CASTLE},{square:b.h8,flag:v.KSIDE_CASTLE}]},E={b:1,w:6};function D(e){return e>>4}function O(e){return e&15}function k(e){return`0123456789`.indexOf(e)!=-1}function A(e){let t=O(e),n=D(e);return`abcdefgh`.substring(t,t+1)+`87654321`.substring(n,n+1)}function j(e){return e===`w`?`b`:`w`}function ae(e){let t=e.split(/\s+/);if(t.length!==6)return{ok:!1,error:`Invalid FEN: must contain six space-delimited fields`};let n=parseInt(t[5],10);if(isNaN(n)||n<=0)return{ok:!1,error:`Invalid FEN: move number must be a positive integer`};let r=parseInt(t[4],10);if(isNaN(r)||r<0)return{ok:!1,error:`Invalid FEN: half move counter number must be a non-negative integer`};if(!/^(-|[abcdefgh][36])$/.test(t[3]))return{ok:!1,error:`Invalid FEN: en-passant square is invalid`};if(/[^kKqQ-]/.test(t[2]))return{ok:!1,error:`Invalid FEN: castling availability is invalid`};if(!/^(w|b)$/.test(t[1]))return{ok:!1,error:`Invalid FEN: side-to-move is invalid`};let i=t[0].split(`/`);if(i.length!==8)return{ok:!1,error:`Invalid FEN: piece data does not contain 8 '/'-delimited rows`};for(let e=0;e<i.length;e++){let t=0,n=!1;for(let r=0;r<i[e].length;r++)if(k(i[e][r])){if(n)return{ok:!1,error:`Invalid FEN: piece data is invalid (consecutive number)`};t+=parseInt(i[e][r],10),n=!0}else{if(!/^[prnbqkPRNBQK]$/.test(i[e][r]))return{ok:!1,error:`Invalid FEN: piece data is invalid (invalid piece)`};t+=1,n=!1}if(t!==8)return{ok:!1,error:`Invalid FEN: piece data is invalid (too many squares in rank)`}}if(t[3][1]==`3`&&t[1]==`w`||t[3][1]==`6`&&t[1]==`b`)return{ok:!1,error:`Invalid FEN: illegal en-passant square`};for(let{color:e,regex:n}of[{color:`white`,regex:/K/g},{color:`black`,regex:/k/g}]){if(!n.test(t[0]))return{ok:!1,error:`Invalid FEN: missing ${e} king`};if((t[0].match(n)||[]).length>1)return{ok:!1,error:`Invalid FEN: too many ${e} kings`}}return Array.from(i[0]+i[7]).some(e=>e.toUpperCase()===`P`)?{ok:!1,error:`Invalid FEN: some pawns are on the edge rows`}:{ok:!0}}function oe(e,t){let n=e.from,r=e.to,i=e.piece,a=0,o=0,s=0;for(let e=0,c=t.length;e<c;e++){let c=t[e].from,l=t[e].to;i===t[e].piece&&n!==c&&r===l&&(a++,D(n)===D(c)&&o++,O(n)===O(c)&&s++)}return a>0?o>0&&s>0?A(n):s>0?A(n).charAt(1):A(n).charAt(0):``}function M(e,t,n,r,i,a=void 0,o=v.NORMAL){let s=D(r);if(i===`p`&&(s===7||s===0))for(let s=0;s<C.length;s++){let c=C[s];e.push({color:t,from:n,to:r,piece:i,captured:a,promotion:c,flags:o|v.PROMOTION})}else e.push({color:t,from:n,to:r,piece:i,captured:a,flags:o})}function se(e){let t=e.charAt(0);return t>=`a`&&t<=`h`?e.match(/[a-h]\d.*[a-h]\d/)?void 0:`p`:(t=t.toLowerCase())===`o`?`k`:t}function N(e){return e.replace(/=/,``).replace(/[+#]?[?!]*$/,``)}var P=class{_board=Array(128);_turn=`w`;_header={};_kings={w:-1,b:-1};_epSquare=-1;_halfMoves=0;_moveNumber=0;_history=[];_comments={};_castling={w:0,b:0};_hash=0n;_positionCount=/* @__PURE__ */ new Map;constructor(e=h,{skipValidation:t=!1}={}){this.load(e,{skipValidation:t})}clear({preserveHeaders:e=!1}={}){this._board=Array(128),this._kings={w:-1,b:-1},this._turn=`w`,this._castling={w:0,b:0},this._epSquare=-1,this._halfMoves=0,this._moveNumber=1,this._history=[],this._comments={},this._header=e?this._header:{...te},this._hash=this._computeHash(),this._positionCount=/* @__PURE__ */ new Map,this._header.SetUp=null,this._header.FEN=null}load(e,{skipValidation:t=!1,preserveHeaders:n=!1}={}){let r=e.split(/\s+/);if(r.length>=2&&r.length<6&&(e=r.concat([`-`,`-`,`0`,`1`].slice(-(6-r.length))).join(` `)),r=e.split(/\s+/),!t){let{ok:t,error:n}=ae(e);if(!t)throw Error(n)}let i=r[0],a=0;this.clear({preserveHeaders:n});for(let e=0;e<i.length;e++){let t=i.charAt(e);if(t===`/`)a+=8;else if(k(t))a+=parseInt(t,10);else{let e=t<`a`?`w`:`b`;this._put({type:t.toLowerCase(),color:e},A(a)),a++}}this._turn=r[1],r[2].indexOf(`K`)>-1&&(this._castling.w|=v.KSIDE_CASTLE),r[2].indexOf(`Q`)>-1&&(this._castling.w|=v.QSIDE_CASTLE),r[2].indexOf(`k`)>-1&&(this._castling.b|=v.KSIDE_CASTLE),r[2].indexOf(`q`)>-1&&(this._castling.b|=v.QSIDE_CASTLE),this._epSquare=r[3]===`-`?-1:b[r[3]],this._halfMoves=parseInt(r[4],10),this._moveNumber=parseInt(r[5],10),this._hash=this._computeHash(),this._updateSetup(e),this._incPositionCount()}fen({forceEnpassantSquare:e=!1}={}){let t=0,n=``;for(let e=b.a8;e<=b.h1;e++){if(this._board[e]){t>0&&(n+=t,t=0);let{color:r,type:i}=this._board[e];n+=r===`w`?i.toUpperCase():i.toLowerCase()}else t++;e+1&136&&(t>0&&(n+=t),e!==b.h1&&(n+=`/`),t=0,e+=8)}let r=``;this._castling.w&v.KSIDE_CASTLE&&(r+=`K`),this._castling.w&v.QSIDE_CASTLE&&(r+=`Q`),this._castling.b&v.KSIDE_CASTLE&&(r+=`k`),this._castling.b&v.QSIDE_CASTLE&&(r+=`q`),r||=`-`;let i=`-`;if(this._epSquare!==-1){if(e)i=A(this._epSquare);else{let e=this._epSquare+(this._turn===`w`?16:-16),t=[e+1,e-1];for(let e of t){if(e&136)continue;let t=this._turn;if(this._board[e]?.color===t&&this._board[e]?.type===`p`){this._makeMove({color:t,from:e,to:this._epSquare,piece:`p`,captured:`p`,flags:v.EP_CAPTURE});let n=!this._isKingAttacked(t);if(this._undoMove(),n){i=A(this._epSquare);break}}}}}return[n,this._turn,r,i,this._halfMoves,this._moveNumber].join(` `)}_pieceKey(e){if(!this._board[e])return 0n;let{color:t,type:n}=this._board[e],r={w:0,b:1}[t],i={p:0,n:1,b:2,r:3,q:4,k:5}[n];return d[r][i][e]}_epKey(){return this._epSquare===-1?0n:f[this._epSquare&7]}_castlingKey(){let e=this._castling.w>>5|this._castling.b>>3;return p[e]}_computeHash(){let e=0n;for(let t=b.a8;t<=b.h1;t++)t&136?t+=7:this._board[t]&&(e^=this._pieceKey(t));return e^=this._epKey(),e^=this._castlingKey(),this._turn===`b`&&(e^=m),e}_updateSetup(e){this._history.length>0||(e===`rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1`?(this._header.SetUp=null,this._header.FEN=null):(this._header.SetUp=`1`,this._header.FEN=e))}reset(){this.load(h)}get(e){return this._board[b[e]]}findPiece(e){let t=[];for(let n=b.a8;n<=b.h1;n++)n&136?n+=7:this._board[n]&&this._board[n]?.color===e.color&&this._board[n].color===e.color&&this._board[n].type===e.type&&t.push(A(n));return t}put({type:e,color:t},n){return this._put({type:e,color:t},n)?(this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),!0):!1}_set(e,t){this._hash^=this._pieceKey(e),this._board[e]=t,this._hash^=this._pieceKey(e)}_put({type:e,color:t},n){if(`pnbrqkPNBRQK`.indexOf(e.toLowerCase())==-1||!(n in b))return!1;let r=b[n];if(e==`k`&&this._kings[t]!=-1&&this._kings[t]!=r)return!1;let i=this._board[r];return i&&i.type===`k`&&(this._kings[i.color]=-1),this._set(r,{type:e,color:t}),e===`k`&&(this._kings[t]=r),!0}_clear(e){this._hash^=this._pieceKey(e),delete this._board[e]}remove(e){let t=this.get(e);return this._clear(b[e]),t&&t.type===`k`&&(this._kings[t.color]=-1),this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),t}_updateCastlingRights(){this._hash^=this._castlingKey();let e=this._board[b.e1]?.type===`k`&&this._board[b.e1]?.color===`w`,t=this._board[b.e8]?.type===`k`&&this._board[b.e8]?.color===`b`;e&&this._board[b.a1]?.type===`r`&&this._board[b.a1]?.color===`w`||(this._castling.w&=-65),e&&this._board[b.h1]?.type===`r`&&this._board[b.h1]?.color===`w`||(this._castling.w&=-33),t&&this._board[b.a8]?.type===`r`&&this._board[b.a8]?.color===`b`||(this._castling.b&=-65),t&&this._board[b.h8]?.type===`r`&&this._board[b.h8]?.color===`b`||(this._castling.b&=-33),this._hash^=this._castlingKey()}_updateEnPassantSquare(){if(this._epSquare===-1)return;let e=this._epSquare+(this._turn===`w`?-16:16),t=this._epSquare+(this._turn===`w`?16:-16),n=[t+1,t-1];this._board[e]!==null||this._board[this._epSquare]!==null||this._board[t]?.color!==j(this._turn)||this._board[t]?.type!==`p`?(this._hash^=this._epKey(),this._epSquare=-1):n.some(e=>!(e&136)&&this._board[e]?.color===this._turn&&this._board[e]?.type===`p`)||(this._hash^=this._epKey(),this._epSquare=-1)}_attacked(e,t,n){let r=[];for(let i=b.a8;i<=b.h1;i++){if(i&136){i+=7;continue}if(this._board[i]===void 0||this._board[i].color!==e)continue;let a=this._board[i],o=i-t;if(o===0)continue;let s=o+119;if(re[s]&S[a.type]){if(a.type===`p`){if(o>0&&a.color===`w`||o<=0&&a.color===`b`){if(n)r.push(A(i));else return!0}continue}if(a.type===`n`||a.type===`k`){if(n){r.push(A(i));continue}return!0}let e=ie[s],c=i+e,l=!1;for(;c!==t;){if(this._board[c]!=null){l=!0;break}c+=e}if(!l){if(n){r.push(A(i));continue}return!0}}}return n?r:!1}attackers(e,t){return t?this._attacked(t,b[e],!0):this._attacked(this._turn,b[e],!0)}_isKingAttacked(e){let t=this._kings[e];return t!==-1&&this._attacked(j(e),t)}hash(){return this._hash.toString(16)}isAttacked(e,t){return this._attacked(t,b[e])}isCheck(){return this._isKingAttacked(this._turn)}inCheck(){return this.isCheck()}isCheckmate(){return this.isCheck()&&this._moves().length===0}isStalemate(){return!this.isCheck()&&this._moves().length===0}isInsufficientMaterial(){let e={b:0,n:0,r:0,q:0,k:0,p:0},t=[],n=0,r=0;for(let i=b.a8;i<=b.h1;i++){if(r=(r+1)%2,i&136){i+=7;continue}let a=this._board[i];a&&(e[a.type]=a.type in e?e[a.type]+1:1,a.type===`b`&&t.push(r),n++)}if(n===2||n===3&&(e.b===1||e.n===1))return!0;if(n===e.b+2){let e=0,n=t.length;for(let r=0;r<n;r++)e+=t[r];if(e===0||e===n)return!0}return!1}isThreefoldRepetition(){return this._getPositionCount(this._hash)>=3}isDrawByFiftyMoves(){return this._halfMoves>=100}isDraw(){return this.isDrawByFiftyMoves()||this.isStalemate()||this.isInsufficientMaterial()||this.isThreefoldRepetition()}isGameOver(){return this.isCheckmate()||this.isDraw()}moves({verbose:e=!1,square:t=void 0,piece:n=void 0}={}){let r=this._moves({square:t,piece:n});return e?r.map(e=>new g(this,e)):r.map(e=>this._moveToSan(e,r))}_moves({legal:e=!0,piece:t=void 0,square:n=void 0}={}){let r=n?n.toLowerCase():void 0,i=t?.toLowerCase(),a=[],o=this._turn,s=j(o),c=b.a8,l=b.h1,u=!1;if(r){if(r in b)c=l=b[r],u=!0;else return[]}for(let e=c;e<=l;e++){if(e&136){e+=7;continue}if(!this._board[e]||this._board[e].color===s)continue;let{type:t}=this._board[e],n;if(t===`p`){if(i&&i!==t)continue;n=e+x[o][0],this._board[n]||(M(a,o,e,n,`p`),n=e+x[o][1],E[o]===D(e)&&!this._board[n]&&M(a,o,e,n,`p`,void 0,v.BIG_PAWN));for(let t=2;t<4;t++)(n=e+x[o][t])&136||(this._board[n]?.color===s?M(a,o,e,n,`p`,this._board[n].type,v.CAPTURE):n===this._epSquare&&M(a,o,e,n,`p`,`p`,v.EP_CAPTURE))}else{if(i&&i!==t)continue;for(let r=0,i=ne[t].length;r<i;r++){let i=ne[t][r];for(n=e;!((n+=i)&136);){if(!this._board[n])M(a,o,e,n,t);else{if(this._board[n].color===o)break;M(a,o,e,n,t,this._board[n].type,v.CAPTURE);break}if(t===`n`||t===`k`)break}}}}if((i===void 0||i===`k`)&&(!u||l===this._kings[o])){if(this._castling[o]&v.KSIDE_CASTLE){let e=this._kings[o],t=e+2;this._board[e+1]||this._board[t]||this._attacked(s,this._kings[o])||this._attacked(s,e+1)||this._attacked(s,t)||M(a,o,this._kings[o],t,`k`,void 0,v.KSIDE_CASTLE)}if(this._castling[o]&v.QSIDE_CASTLE){let e=this._kings[o],t=e-2;this._board[e-1]||this._board[e-2]||this._board[e-3]||this._attacked(s,this._kings[o])||this._attacked(s,e-1)||this._attacked(s,t)||M(a,o,this._kings[o],t,`k`,void 0,v.QSIDE_CASTLE)}}if(!e||this._kings[o]===-1)return a;let d=[];for(let e=0,t=a.length;e<t;e++)this._makeMove(a[e]),this._isKingAttacked(o)||d.push(a[e]),this._undoMove();return d}move(e,{strict:t=!1}={}){let n=null;if(typeof e==`string`)n=this._moveFromSan(e,t);else if(e===null)n=this._moveFromSan(`--`,t);else if(typeof e==`object`){let t=this._moves();for(let r=0,i=t.length;r<i;r++)if(e.from===A(t[r].from)&&e.to===A(t[r].to)&&(!(`promotion`in t[r])||e.promotion===t[r].promotion)){n=t[r];break}}if(!n)throw Error(typeof e==`string`?`Invalid move: ${e}`:`Invalid move: ${JSON.stringify(e)}`);if(this.isCheck()&&n.flags&v.NULL_MOVE)throw Error(`Null move not allowed when in check`);let r=new g(this,n);return this._makeMove(n),this._incPositionCount(),r}_push(e){this._history.push({move:e,kings:{b:this._kings.b,w:this._kings.w},turn:this._turn,castling:{b:this._castling.b,w:this._castling.w},epSquare:this._epSquare,halfMoves:this._halfMoves,moveNumber:this._moveNumber})}_movePiece(e,t){this._hash^=this._pieceKey(e),this._board[t]=this._board[e],delete this._board[e],this._hash^=this._pieceKey(t)}_makeMove(e){let t=this._turn,n=j(t);if(this._push(e),e.flags&v.NULL_MOVE)t===`b`&&this._moveNumber++,this._halfMoves++,this._turn=n,this._epSquare=-1;else{if(this._hash^=this._epKey(),this._hash^=this._castlingKey(),e.captured&&(this._hash^=this._pieceKey(e.to)),this._movePiece(e.from,e.to),e.flags&v.EP_CAPTURE&&(this._turn===`b`?this._clear(e.to-16):this._clear(e.to+16)),e.promotion&&(this._clear(e.to),this._set(e.to,{type:e.promotion,color:t})),this._board[e.to].type===`k`){if(this._kings[t]=e.to,e.flags&v.KSIDE_CASTLE){let t=e.to-1,n=e.to+1;this._movePiece(n,t)}else if(e.flags&v.QSIDE_CASTLE){let t=e.to+1,n=e.to-2;this._movePiece(n,t)}this._castling[t]=0}if(this._castling[t]){for(let n=0,r=T[t].length;n<r;n++)if(e.from===T[t][n].square&&this._castling[t]&T[t][n].flag){this._castling[t]^=T[t][n].flag;break}}if(this._castling[n]){for(let t=0,r=T[n].length;t<r;t++)if(e.to===T[n][t].square&&this._castling[n]&T[n][t].flag){this._castling[n]^=T[n][t].flag;break}}if(this._hash^=this._castlingKey(),e.flags&v.BIG_PAWN){let r;r=t===`b`?e.to-16:e.to+16,!(e.to-1&136)&&this._board[e.to-1]?.type===`p`&&this._board[e.to-1]?.color===n||!(e.to+1&136)&&this._board[e.to+1]?.type===`p`&&this._board[e.to+1]?.color===n?(this._epSquare=r,this._hash^=this._epKey()):this._epSquare=-1}else this._epSquare=-1;e.piece===`p`||e.flags&(v.CAPTURE|v.EP_CAPTURE)?this._halfMoves=0:this._halfMoves++,t===`b`&&this._moveNumber++,this._turn=n,this._hash^=m}}undo(){let e=this._hash,t=this._undoMove();if(t){let n=new g(this,t);return this._decPositionCount(e),n}return null}_undoMove(){let e=this._history.pop();if(e===void 0)return null;this._hash^=this._epKey(),this._hash^=this._castlingKey();let t=e.move;this._kings=e.kings,this._turn=e.turn,this._castling=e.castling,this._epSquare=e.epSquare,this._halfMoves=e.halfMoves,this._moveNumber=e.moveNumber,this._hash^=this._epKey(),this._hash^=this._castlingKey(),this._hash^=m;let n=this._turn,r=j(n);if(t.flags&v.NULL_MOVE)return t;if(this._movePiece(t.to,t.from),t.piece&&(this._clear(t.from),this._set(t.from,{type:t.piece,color:n})),t.captured){if(t.flags&v.EP_CAPTURE){let e;e=n===`b`?t.to-16:t.to+16,this._set(e,{type:`p`,color:r})}else this._set(t.to,{type:t.captured,color:r})}if(t.flags&(v.KSIDE_CASTLE|v.QSIDE_CASTLE)){let e,n;t.flags&v.KSIDE_CASTLE?(e=t.to+1,n=t.to-1):(e=t.to-2,n=t.to+1),this._movePiece(n,e)}return t}pgn({newline:e=`
`,maxWidth:t=0}={}){let n=[],r=!1;for(let t in this._header)this._header[t]&&n.push(`[${t} "${this._header[t]}"]`+e),r=!0;r&&this._history.length&&n.push(e);let i=e=>{let t=this._comments[this.fen()];if(t!==void 0){let n=e.length>0?` `:``;e=`${e}${n}{${t}}`}return e},a=[];for(;this._history.length>0;)a.push(this._undoMove());let o=[],s=``;for(a.length===0&&o.push(i(``));a.length>0;){s=i(s);let e=a.pop();if(!e)break;if(!this._history.length&&e.color===`b`){let e=`${this._moveNumber}. ...`;s=s?`${s} ${e}`:e}else e.color===`w`&&(s.length&&o.push(s),s=this._moveNumber+`.`);s=s+` `+this._moveToSan(e,this._moves({legal:!0})),this._makeMove(e)}if(s.length&&o.push(i(s)),o.push(this._header.Result||`*`),t===0)return n.join(``)+o.join(` `);let c=function(){return n.length>0&&n[n.length-1]===` `&&(n.pop(),!0)},l=function(r,i){for(let a of i.split(` `))if(a){if(r+a.length>t){for(;c();)r--;n.push(e),r=0}n.push(a),r+=a.length,n.push(` `),r++}return c()&&r--,r},u=0;for(let r=0;r<o.length;r++)u+o[r].length>t&&o[r].includes(`{`)?u=l(u,o[r]):(u+o[r].length>t&&r!==0?(n[n.length-1]===` `&&n.pop(),n.push(e),u=0):r!==0&&(n.push(` `),u++),n.push(o[r]),u+=o[r].length);return n.join(``)}header(...e){for(let t=0;t<e.length;t+=2)typeof e[t]==`string`&&typeof e[t+1]==`string`&&(this._header[e[t]]=e[t+1]);return this._header}setHeader(e,t){return this._header[e]=t??y[e]??null,this.getHeaders()}removeHeader(e){return e in this._header&&(this._header[e]=y[e]||null,!0)}getHeaders(){let e={};for(let[t,n]of Object.entries(this._header))n!==null&&(e[t]=n);return e}loadPgn(e,{strict:t=!1,newlineChar:n=`\r?
`}={}){n!==`\r?
`&&(e=e.replace(new RegExp(n,`g`),`
`));let r=o(e);this.reset();let i=r.headers,a=``;for(let e in i)e.toLowerCase()===`fen`&&(a=i[e]),this.header(e,i[e]);if(!t)a&&this.load(a,{preserveHeaders:!0});else if(i.SetUp===`1`){if(!(`FEN`in i))throw Error(`Invalid PGN: FEN tag must be supplied with SetUp tag`);this.load(i.FEN,{preserveHeaders:!0})}let s=r.root;for(;s;){if(s.move){let e=this._moveFromSan(s.move,t);if(e==null)throw Error(`Invalid move in PGN: ${s.move}`);this._makeMove(e),this._incPositionCount()}s.comment!==void 0&&(this._comments[this.fen()]=s.comment),s=s.variations[0]}let c=r.result;c&&Object.keys(this._header).length&&this._header.Result!==c&&this.setHeader(`Result`,c)}_moveToSan(e,t){let n=``;if(e.flags&v.KSIDE_CASTLE)n=`O-O`;else if(e.flags&v.QSIDE_CASTLE)n=`O-O-O`;else if(e.flags&v.NULL_MOVE)return`--`;else{if(e.piece!==`p`){let r=oe(e,t);n+=e.piece.toUpperCase()+r}e.flags&(v.CAPTURE|v.EP_CAPTURE)&&(e.piece===`p`&&(n+=A(e.from)[0]),n+=`x`),n+=A(e.to),e.promotion&&(n+=`=`+e.promotion.toUpperCase())}return this._makeMove(e),this.isCheck()&&(this.isCheckmate()?n+=`#`:n+=`+`),this._undoMove(),n}_moveFromSan(e,t=!1){let n=N(e);if(t||(n===`0-0`?n=`O-O`:n===`0-0-0`&&(n=`O-O-O`)),n==`--`)return{color:this._turn,from:0,to:0,piece:`k`,flags:v.NULL_MOVE};let r=se(n),i=this._moves({legal:!0,piece:r});for(let e=0,t=i.length;e<t;e++)if(n===N(this._moveToSan(i[e],i)))return i[e];if(t)return null;let a,o,s,c,l,u=!1;if(o=n.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/),(o||=n.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/))&&(a=o[1],s=o[2],c=o[3],l=o[4],s.length==1&&(u=!0)),r=se(n),i=this._moves({legal:!0,piece:a||r}),!c)return null;for(let e=0,t=i.length;e<t;e++)if(!s){if(n===N(this._moveToSan(i[e],i)).replace(`x`,``))return i[e]}else if((!a||a.toLowerCase()==i[e].piece)&&b[s]==i[e].from&&b[c]==i[e].to&&(!l||l.toLowerCase()==i[e].promotion))return i[e];else if(u){let t=A(i[e].from);if((!a||a.toLowerCase()==i[e].piece)&&b[c]==i[e].to&&(s==t[0]||s==t[1])&&(!l||l.toLowerCase()==i[e].promotion))return i[e]}return null}ascii(){let e=`   +------------------------+
`;for(let t=b.a8;t<=b.h1;t++){if(O(t)===0&&(e+=` `+`87654321`[D(t)]+` |`),this._board[t]){let n=this._board[t].type,r=this._board[t].color===`w`?n.toUpperCase():n.toLowerCase();e+=` `+r+` `}else e+=` . `;t+1&136&&(e+=`|
`,t+=8)}return e+=`   +------------------------+
`,e+=`     a  b  c  d  e  f  g  h`}perft(e){let t=this._moves({legal:!1}),n=0,r=this._turn;for(let i=0,a=t.length;i<a;i++)this._makeMove(t[i]),this._isKingAttacked(r)||(e-1>0?n+=this.perft(e-1):n++),this._undoMove();return n}setTurn(e){return this._turn!=e&&(this.move(`--`),!0)}turn(){return this._turn}board(){let e=[],t=[];for(let n=b.a8;n<=b.h1;n++)this._board[n]==null?t.push(null):t.push({square:A(n),type:this._board[n].type,color:this._board[n].color}),n+1&136&&(e.push(t),t=[],n+=8);return e}squareColor(e){if(e in b){let t=b[e];return(D(t)+O(t))%2==0?`light`:`dark`}return null}history({verbose:e=!1}={}){let t=[],n=[];for(;this._history.length>0;)t.push(this._undoMove());for(;;){let r=t.pop();if(!r)break;e?n.push(new g(this,r)):n.push(this._moveToSan(r,this._moves())),this._makeMove(r)}return n}_getPositionCount(e){return this._positionCount.get(e)??0}_incPositionCount(){this._positionCount.set(this._hash,(this._positionCount.get(this._hash)??0)+1)}_decPositionCount(e){let t=this._positionCount.get(e)??0;t===1?this._positionCount.delete(e):this._positionCount.set(e,t-1)}_pruneComments(){let e=[],t={},n=e=>{e in this._comments&&(t[e]=this._comments[e])};for(;this._history.length>0;)e.push(this._undoMove());for(n(this.fen());;){let t=e.pop();if(!t)break;this._makeMove(t),n(this.fen())}this._comments=t}getComment(){return this._comments[this.fen()]}setComment(e){this._comments[this.fen()]=e.replace(`{`,`[`).replace(`}`,`]`)}deleteComment(){return this.removeComment()}removeComment(){let e=this._comments[this.fen()];return delete this._comments[this.fen()],e}getComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>({fen:e,comment:this._comments[e]}))}deleteComments(){return this.removeComments()}removeComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>{let t=this._comments[e];return delete this._comments[e],{fen:e,comment:t}})}setCastlingRights(e,t){for(let n of[`k`,`q`])t[n]!==void 0&&(t[n]?this._castling[e]|=w[n]:this._castling[e]&=~w[n]);this._updateCastlingRights();let n=this.getCastlingRights(e);return(t.k===void 0||t.k===n.k)&&(t.q===void 0||t.q===n.q)}getCastlingRights(e){return{k:(this._castling[e]&w.k)!==0,q:(this._castling[e]&w.q)!==0}}moveNumber(){return this._moveNumber}};
/*
 * Satranç arama motoru (aiWorker içine gömülür, bağımlılığı yoktur).
 * 0x88 tahta, negamax + alfa-beta (PVS), iteratif derinleştirme, transpozisyon tablosu,
 * killer/history sıralaması, şah uzatması, null-move, geç hamle azaltması, sessizlik araması.
 * Puanlar sırası gelen taraf açısındandır; mat = MATE - (kökten uzaklık).
 */
var SatEngine = (() => {
  const P = 1, N = 2, B = 3, R = 4, Q = 5, K = 6;           // siyah = taş | 8
  const MATE = 30000, MATE_BOUND = 29000, INF = 32000, MAX_PLY = 64;
  const VAL = [0, 100, 320, 330, 500, 900, 0];
  const EP = 1, CASTLE = 2, DOUBLE = 3;
  const DIR = { 2: [-33, -31, -18, -14, 14, 18, 31, 33], 3: [-17, -15, 15, 17], 4: [-16, -1, 1, 16], 5: [-17, -16, -15, -1, 1, 15, 16, 17] };
  DIR[6] = DIR[5];
  const CH = '.pnbrqk';

  // ---- Konum tabloları (beyaz açısından, a8 = 0)
  const PST = {
    [P]: [0,0,0,0,0,0,0,0,50,50,50,50,50,50,50,50,10,10,20,30,30,20,10,10,5,5,10,25,25,10,5,5,0,0,0,20,20,0,0,0,5,-5,-10,0,0,-10,-5,5,5,10,10,-20,-20,10,10,5,0,0,0,0,0,0,0,0],
    [N]: [-50,-40,-30,-30,-30,-30,-40,-50,-40,-20,0,0,0,0,-20,-40,-30,0,10,15,15,10,0,-30,-30,5,15,20,20,15,5,-30,-30,0,15,20,20,15,0,-30,-30,5,10,15,15,10,5,-30,-40,-20,0,5,5,0,-20,-40,-50,-40,-30,-30,-30,-30,-40,-50],
    [B]: [-20,-10,-10,-10,-10,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,10,10,5,0,-10,-10,5,5,10,10,5,5,-10,-10,0,10,10,10,10,0,-10,-10,10,10,10,10,10,10,-10,-10,5,0,0,0,0,5,-10,-20,-10,-10,-10,-10,-10,-10,-20],
    [R]: [0,0,0,0,0,0,0,0,5,10,10,10,10,10,10,5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,0,0,0,5,5,0,0,0],
    [Q]: [-20,-10,-10,-5,-5,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,5,5,5,0,-10,-5,0,5,5,5,5,0,-5,0,0,5,5,5,5,0,-5,-10,5,5,5,5,5,0,-10,-10,0,5,0,0,0,0,-10,-20,-10,-10,-5,-5,-10,-10,-20],
    [K]: [-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-20,-30,-30,-40,-40,-30,-30,-20,-10,-20,-20,-20,-20,-20,-20,-10,20,20,0,0,0,0,20,20,20,30,10,0,0,10,30,20],
  };
  const KING_EG = [-50,-40,-30,-20,-20,-30,-40,-50,-30,-20,-10,0,0,-10,-20,-30,-30,-10,20,30,30,20,-10,-30,-30,-10,30,40,40,30,-10,-30,-30,-10,30,40,40,30,-10,-30,-30,-10,20,30,30,20,-10,-30,-30,-30,0,0,0,0,-30,-30,-50,-30,-30,-30,-30,-30,-30,-50];
  const PASSED_MG = [0, 60, 40, 24, 12, 6, 4, 0], PASSED_EG = [0, 140, 90, 55, 30, 16, 10, 0]; // satır (0 = 8. yatay)
  const MG = [], EG = [];
  for (let p = 0; p < 16; p++) {
    MG[p] = new Int16Array(128); EG[p] = new Int16Array(128);
    const t = p & 7; if (t < 1 || t > 6) continue;
    for (let s = 0; s < 128; s++) {
      if (s & 0x88) continue;
      const i = (p & 8 ? 7 - (s >> 4) : s >> 4) * 8 + (s & 7);
      MG[p][s] = VAL[t] + PST[t][i];
      EG[p][s] = VAL[t] + (t === K ? KING_EG[i] : t === P ? (PST[P][i] >> 1) + 10 : PST[t][i]);
    }
  }

  // ---- Zobrist (sabit tohum: her çalışmada aynı)
  let seed = 0x2F6E2B1;
  // Üreteç doğrusal OLMAMALI (xorshift gibi): yoksa h1 ve h2 bağımlı olur, farklı konumlar TT'de karışır.
  const rnd = () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return (t ^ t >>> 14) | 0; };
  const table = n => Int32Array.from({ length: n }, rnd);
  const Z1 = table(16 * 128), Z2 = table(16 * 128), ZC1 = table(16), ZC2 = table(16), ZE1 = table(8), ZE2 = table(8), ZT1 = rnd(), ZT2 = rnd();

  // ---- Tahta durumu
  const bd = new Uint8Array(128), king = [0, 0];
  let side = 0, castle = 0, ep = -1, half = 0, h1 = 0, h2 = 0, sp = 0;
  const uCap = new Uint8Array(1024), uCastle = new Uint8Array(1024), uEp = new Int16Array(1024), uHalf = new Int16Array(1024), uH1 = new Int32Array(1024), uH2 = new Int32Array(1024);
  let gh1 = [], gh2 = [];                                    // oyunda daha önce görülen konumlar
  const CMASK = new Uint8Array(128).fill(15);
  CMASK[116] = 15 ^ 3; CMASK[119] = 15 ^ 1; CMASK[112] = 15 ^ 2; CMASK[4] = 15 ^ 12; CMASK[7] = 15 ^ 4; CMASK[0] = 15 ^ 8;

  const put = (p, s) => { bd[s] = p; h1 ^= Z1[p << 7 | s]; h2 ^= Z2[p << 7 | s]; };
  const del = s => { const p = bd[s]; bd[s] = 0; h1 ^= Z1[p << 7 | s]; h2 ^= Z2[p << 7 | s]; };
  const sq = a => (56 - a.charCodeAt(1)) * 16 + a.charCodeAt(0) - 97;
  const alg = s => String.fromCharCode(97 + (s & 7), 56 - (s >> 4));
  // Geçerken alma karesi yalnızca gerçekten alabilecek piyon varsa konumun parçasıdır.
  const epUsable = s => {
    if (s < 0) return false;
    const pw = side << 3 | P, back = side ? -16 : 16;
    return (!(s + back + 1 & 0x88) && bd[s + back + 1] === pw) || (!(s + back - 1 & 0x88) && bd[s + back - 1] === pw);
  };
  const setEp = s => { if (ep >= 0) { h1 ^= ZE1[ep & 7]; h2 ^= ZE2[ep & 7]; } ep = s; if (ep >= 0) { h1 ^= ZE1[ep & 7]; h2 ^= ZE2[ep & 7]; } };

  function load(fen) {
    const f = fen.split(' '); bd.fill(0); h1 = h2 = 0; sp = 0; ep = -1;
    let s = 0;
    for (const c of f[0]) {
      if (c === '/') s = (s & 0x70) + 16;
      else if (c >= '1' && c <= '8') s += +c;
      else { const t = CH.indexOf(c.toLowerCase()), p = c === c.toLowerCase() ? t | 8 : t; put(p, s); if (t === K) king[p >> 3] = s; s++; }
    }
    side = f[1] === 'b' ? 1 : 0; if (side) { h1 ^= ZT1; h2 ^= ZT2; }
    castle = 0; for (const c of f[2] || '-') castle |= { K: 1, Q: 2, k: 4, q: 8 }[c] || 0;
    h1 ^= ZC1[castle]; h2 ^= ZC2[castle];
    if (f[3] && f[3] !== '-' && epUsable(sq(f[3]))) setEp(sq(f[3]));
    half = +f[4] || 0;
  }
  /** s karesi "by" renginin tehdidi altında mı? */
  function attacked(s, by) {
    const c = by << 3, pd = by ? -16 : 16; let t;
    if (!((t = s + pd - 1) & 0x88) && bd[t] === (c | P)) return true;
    if (!((t = s + pd + 1) & 0x88) && bd[t] === (c | P)) return true;
    for (let i = 0; i < 8; i++) { t = s + DIR[2][i]; if (!(t & 0x88) && bd[t] === (c | N)) return true; }
    for (let i = 0; i < 8; i++) {
      const d = DIR[5][i], diag = d & 1 && (d > 1 || d < -1); t = s + d;
      if (!(t & 0x88) && bd[t] === (c | K)) return true;
      while (!(t & 0x88)) { const p = bd[t]; if (p) { if (p === (c | Q) || p === (c | (diag ? B : R))) return true; break; } t += d; }
    }
    return false;
  }
  const inCheck = () => attacked(king[side], side ^ 1);

  /** Sözde yasal hamleler; capsOnly: yalnızca alma ve vezire terfi. */
  function gen(out, capsOnly) {
    let n = 0; const us = side << 3, up = side ? 16 : -16, startRow = side ? 1 : 6, lastRow = side ? 7 : 0;
    for (let s = 0; s < 120; s++) {
      if (s & 0x88) { s += 7; continue; }
      const p = bd[s]; if (!p || (p & 8) !== us) continue;
      const t = p & 7;
      if (t === P) {
        let to = s + up;
        if (!(to & 0x88) && !bd[to]) {
          if (to >> 4 === lastRow) { out[n++] = s | to << 7 | Q << 14; if (!capsOnly) { out[n++] = s | to << 7 | N << 14; out[n++] = s | to << 7 | R << 14; out[n++] = s | to << 7 | B << 14; } }
          else if (!capsOnly) { out[n++] = s | to << 7; if (s >> 4 === startRow && !bd[to + up]) out[n++] = s | to + up << 7 | DOUBLE << 17; }
        }
        for (let k = -1; k < 2; k += 2) {
          to = s + up + k; if (to & 0x88) continue; const x = bd[to];
          if (x && (x & 8) !== us) {
            if (to >> 4 === lastRow) { out[n++] = s | to << 7 | Q << 14; if (!capsOnly) { out[n++] = s | to << 7 | N << 14; out[n++] = s | to << 7 | R << 14; out[n++] = s | to << 7 | B << 14; } }
            else out[n++] = s | to << 7;
          } else if (to === ep) out[n++] = s | to << 7 | EP << 17;
        }
        continue;
      }
      const ds = DIR[t], slide = t >= B && t <= Q;
      for (let i = 0; i < ds.length; i++) {
        let to = s + ds[i];
        while (!(to & 0x88)) {
          const x = bd[to];
          if (x) { if ((x & 8) !== us) out[n++] = s | to << 7; break; }
          if (!capsOnly) out[n++] = s | to << 7;
          if (!slide) break; to += ds[i];
        }
      }
      if (t === K && !capsOnly) {
        const kr = side ? 4 : 1, home = side ? 4 : 116, op = side ^ 1;
        if (s === home && castle & (kr | kr << 1) && !attacked(s, op)) {
          if (castle & kr && !bd[s + 1] && !bd[s + 2] && !attacked(s + 1, op)) out[n++] = s | s + 2 << 7 | CASTLE << 17;
          if (castle & kr << 1 && !bd[s - 1] && !bd[s - 2] && !bd[s - 3] && !attacked(s - 1, op)) out[n++] = s | s - 2 << 7 | CASTLE << 17;
        }
      }
    }
    return n;
  }
  /** Hamleyi oynar; kendi şahını tehdit altında bırakıyorsa geri alıp false döner. */
  function make(m) {
    const from = m & 127, to = m >> 7 & 127, pr = m >> 14 & 7, fl = m >> 17, p = bd[from];
    const cs = fl === EP ? to + (side ? -16 : 16) : to, cap = bd[cs];
    uCap[sp] = cap; uCastle[sp] = castle; uEp[sp] = ep; uHalf[sp] = half; uH1[sp] = h1; uH2[sp] = h2; sp++;
    if (cap) del(cs);
    del(from); put(pr ? side << 3 | pr : p, to);
    if ((p & 7) === K) {
      king[side] = to;
      if (fl === CASTLE) { const rf = to > from ? from + 3 : from - 4, rt = (from + to) >> 1, r = bd[rf]; del(rf); put(r, rt); }
    }
    half = cap || (p & 7) === P ? 0 : half + 1;
    const nc = castle & CMASK[from] & CMASK[to];
    if (nc !== castle) { h1 ^= ZC1[castle] ^ ZC1[nc]; h2 ^= ZC2[castle] ^ ZC2[nc]; castle = nc; }
    setEp(-1);
    side ^= 1; h1 ^= ZT1; h2 ^= ZT2;
    if (fl === DOUBLE && epUsable((from + to) >> 1)) setEp((from + to) >> 1);
    if (attacked(king[side ^ 1], side)) { unmake(m); return false; }
    return true;
  }
  function unmake(m) {
    const from = m & 127, to = m >> 7 & 127, pr = m >> 14 & 7, fl = m >> 17;
    side ^= 1; sp--;
    const p = pr ? side << 3 | P : bd[to]; bd[to] = 0; bd[from] = p;
    if (uCap[sp]) bd[fl === EP ? to + (side ? -16 : 16) : to] = uCap[sp];
    if ((p & 7) === K) { king[side] = from; if (fl === CASTLE) { const rf = to > from ? from + 3 : from - 4, rt = (from + to) >> 1; bd[rf] = bd[rt]; bd[rt] = 0; } }
    castle = uCastle[sp]; ep = uEp[sp]; half = uHalf[sp]; h1 = uH1[sp]; h2 = uH2[sp];
  }

  // ---- Değerlendirme
  const pawnFile = [new Uint8Array(10), new Uint8Array(10)], front = [new Uint8Array(10), new Uint8Array(10)];
  const PHASE = [0, 0, 1, 1, 2, 4, 0], MOB = [0, 0, 4, 4, 2, 1, 0];
  const pl = new Uint8Array(64);
  /** Statik puan (sırası gelen taraf açısından). */
  function evaluate() {
    let mg = 0, eg = 0, ph = 0, n = 0, minors = 0, heavy = 0; const bishops = [0, 0];
    pawnFile[0].fill(0); pawnFile[1].fill(0); front[0].fill(7); front[1].fill(0); // front: en gerideki piyon satırı
    for (let s = 0; s < 120; s++) {
      if (s & 0x88) { s += 7; continue; }
      const p = bd[s]; if (!p) continue;
      const c = p >> 3, t = p & 7, sg = c ? -1 : 1;
      mg += sg * MG[p][s]; eg += sg * EG[p][s]; ph += PHASE[t]; pl[n++] = s;
      if (t === P) {
        const f = (s & 7) + 1, r = s >> 4; pawnFile[c][f]++; heavy++;
        if (c) { if (pawnFile[1][f] === 1 || r < front[1][f]) front[1][f] = r; } else if (pawnFile[0][f] === 1 || r > front[0][f]) front[0][f] = r;
      } else if (t === N || t === B) { minors++; if (t === B) bishops[c]++; } else if (t !== K) heavy++;
    }
    if (!heavy && minors < 2) return 0;                      // yetersiz materyal
    if (bishops[0] > 1) { mg += 25; eg += 45; } if (bishops[1] > 1) { mg -= 25; eg -= 45; }
    for (let i = 0; i < n; i++) {
      const s = pl[i], p = bd[s], c = p >> 3, t = p & 7, sg = c ? -1 : 1, f = (s & 7) + 1, r = s >> 4, o = c ^ 1;
      if (t === P) {
        if (pawnFile[c][f] > 1) { mg -= sg * 8; eg -= sg * 14; }
        if (!pawnFile[c][f - 1] && !pawnFile[c][f + 1]) { mg -= sg * 12; eg -= sg * 12; }
        let passed = true;
        for (let g = f - 1; g <= f + 1 && passed; g++) if (g > 0 && g < 9 && pawnFile[o][g] && (c ? front[0][g] > r : front[1][g] < r)) passed = false;
        if (passed) { const k = c ? 7 - r : r; mg += sg * PASSED_MG[k]; eg += sg * PASSED_EG[k]; }
      } else if (t !== K) {
        let m = 0; const ds = DIR[t];
        for (let d = 0; d < ds.length; d++) { let to = s + ds[d]; while (!(to & 0x88)) { const x = bd[to]; if (!x || x >> 3 !== c) m++; if (x || t === N) break; to += ds[d]; } }
        mg += sg * MOB[t] * (m - 4); eg += sg * MOB[t] * (m - 4);
        if (t === R && !pawnFile[c][f]) { const v = pawnFile[o][f] ? 10 : 22; mg += sg * v; eg += sg * (v >> 1); }
      } else {                                               // şahın önündeki piyon kalkanı
        const up = c ? 16 : -16; let sh = 0;
        if (c ? r < 2 : r > 5) for (let k = -1; k < 2; k++) { const a = s + up + k; if (!(a & 0x88) && bd[a] === (c << 3 | P)) sh += 10; else if (!(a + up & 0x88) && bd[a + up] === (c << 3 | P)) sh += 5; }
        for (let g = f - 1; g <= f + 1; g++) if (g > 0 && g < 9 && !pawnFile[c][g]) sh -= 12;
        mg += sg * sh;
      }
    }
    if (ph > 24) ph = 24;
    let v = (mg * ph + eg * (24 - ph)) / 24;
    // Matı bitirmeye yardım: önde olan taraf rakip şahı kenara sürer, kendi şahını yaklaştırır.
    if (ph <= 8 && Math.abs(v) > 350) {
      const wk = king[v > 0 ? 0 : 1], lk = king[v > 0 ? 1 : 0], cx = Math.abs((lk & 7) * 2 - 7), cy = Math.abs((lk >> 4) * 2 - 7);
      const d = Math.max(Math.abs((wk & 7) - (lk & 7)), Math.abs((wk >> 4) - (lk >> 4)));
      v += (v > 0 ? 1 : -1) * ((cx + cy) * 5 + (7 - d) * 8);
    }
    v = Math.trunc(v * (100 - Math.min(half, 100) * .5) / 100); // 50 hamle kuralı yaklaşırken ilerleme iste
    return (side ? -v : v) + 8;
  }

  // ---- Arama
  const TT = 1 << 18, tK1 = new Int32Array(TT), tK2 = new Int32Array(TT), tM = new Int32Array(TT), tS = new Int16Array(TT), tD = new Int8Array(TT), tF = new Uint8Array(TT); // F: 1 tam, 2 alt sınır, 3 üst sınır
  const buf = Array.from({ length: MAX_PLY + 34 }, () => new Int32Array(256)), scr = Array.from({ length: MAX_PLY + 34 }, () => new Int32Array(256));
  const killer = new Int32Array(2 * (MAX_PLY + 34)), hist = new Int32Array(16 * 128);
  let nodes = 0, deadline = 0, aborted = false;
  const tick = () => { if ((++nodes & 1023) === 0 && Date.now() > deadline) aborted = true; return aborted; };

  /** Konum bu dalda ya da oyunda daha önce görüldü mü? (tekrar -> beraberlik) */
  function repeated() {
    for (let i = sp - 2, k = 2; i >= 0 && k <= half; i -= 2, k += 2) if (uH1[i] === h1 && uH2[i] === h2) return true;
    for (let i = gh1.length - 1; i >= 0; i--) if (gh1[i] === h1 && gh2[i] === h2) return true;
    return false;
  }
  function score(list, n, ply, ttm, sc) {
    for (let i = 0; i < n; i++) {
      const m = list[i], v = bd[m >> 7 & 127], a = bd[m & 127] & 7, pr = m >> 14 & 7;
      sc[i] = m === ttm ? 1e9 : v || pr || m >> 17 === EP ? 1e8 + (v ? VAL[v & 7] : m >> 17 === EP ? 100 : 0) * 16 + (pr ? VAL[pr] * 8 : 0) - (a === K ? 1000 : VAL[a])
        : m === killer[ply * 2] ? 9e7 : m === killer[ply * 2 + 1] ? 8e7 : hist[bd[m & 127] << 7 | m >> 7 & 127];
    }
  }
  function next(list, sc, i, n) {
    let b = i; for (let j = i + 1; j < n; j++) if (sc[j] > sc[b]) b = j;
    if (b !== i) { const m = list[i], s = sc[i]; list[i] = list[b]; sc[i] = sc[b]; list[b] = m; sc[b] = s; }
    return list[i];
  }
  function quiesce(alpha, beta, ply, qd) {
    if (tick()) return 0;
    const chk = qd > -6 && inCheck();
    let best = -INF;
    if (!chk) { best = evaluate(); if (best >= beta || ply >= MAX_PLY + 30) return best; if (best > alpha) alpha = best; }
    else if (ply >= MAX_PLY + 30) return evaluate();
    const list = buf[ply], sc = scr[ply], n = gen(list, !chk), stand = best; let legal = 0;
    score(list, n, ply, 0, sc);
    for (let i = 0; i < n; i++) {
      const m = next(list, sc, i, n), to = m >> 7 & 127;
      if (!chk) {
        const v = VAL[bd[to] & 7] || 100, a = VAL[bd[m & 127] & 7];
        if (!(m >> 14 & 7) && stand + v + 200 < alpha) continue;             // kazandırsa bile yetmez
        if (v + 50 < a && attacked(to, side ^ 1)) continue;                  // korunan ucuz taşa pahalı taş
      }
      if (!make(m)) continue; legal++;
      const s = -quiesce(-beta, -alpha, ply + 1, qd - 1); unmake(m);
      if (aborted) return 0;
      if (s > best) { best = s; if (s > alpha) { alpha = s; if (s >= beta) break; } }
    }
    return chk && !legal ? -MATE + ply : best;
  }
  function search(depth, alpha, beta, ply, nullOk) {
    if (repeated() || (half >= 100 && !inCheck())) return 0;
    if (alpha < -MATE + ply) alpha = -MATE + ply;                            // mat uzaklığı budaması
    if (beta > MATE - ply - 1) beta = MATE - ply - 1;
    if (alpha >= beta) return alpha;
    const chk = inCheck(); if (chk) depth++;                                 // şah uzatması
    if (depth <= 0 || ply >= MAX_PLY) return quiesce(alpha, beta, ply, 0);
    if (tick()) return 0;
    const ti = (h1 ^ h1 >>> 14) & TT - 1, pv = beta - alpha > 1; let ttm = 0;
    if (tK1[ti] === h1 && tK2[ti] === h2) {
      ttm = tM[ti];
      if (tD[ti] >= depth && !pv && half < 80) { let s = tS[ti]; if (s > MATE_BOUND) s -= ply; else if (s < -MATE_BOUND) s += ply; if (tF[ti] === 1 || (tF[ti] === 2 && s >= beta) || (tF[ti] === 3 && s <= alpha)) return s; }
    }
    if (!pv && !chk && nullOk && depth >= 3 && beta < MATE_BOUND && beta > -MATE_BOUND && hasPiece() && evaluate() >= beta) {
      uCap[sp] = 0; uCastle[sp] = castle; uEp[sp] = ep; uHalf[sp] = half; uH1[sp] = h1; uH2[sp] = h2; sp++;
      setEp(-1); side ^= 1; h1 ^= ZT1; h2 ^= ZT2; const oh = half; half = 0;
      const s = -search(depth - 3 - (depth > 6 ? 1 : 0), -beta, -beta + 1, ply + 1, false);
      sp--; side ^= 1; half = oh; ep = uEp[sp]; h1 = uH1[sp]; h2 = uH2[sp];
      if (aborted) return 0; if (s >= beta) return s > MATE_BOUND ? beta : s;
    }
    const list = buf[ply], sc = scr[ply], n = gen(list, false), a0 = alpha; let best = -INF, bm = 0, legal = 0;
    score(list, n, ply, ttm, sc);
    for (let i = 0; i < n; i++) {
      const m = next(list, sc, i, n), to = m >> 7 & 127, quiet = !bd[to] && !(m >> 14 & 7) && m >> 17 !== EP, pc = bd[m & 127];
      if (!make(m)) continue; legal++;
      let s;
      if (legal === 1) s = -search(depth - 1, -beta, -alpha, ply + 1, true);
      else {
        let red = quiet && depth >= 3 && legal > 3 && !chk && !inCheck() ? 1 + (legal > 10 ? 1 : 0) + (depth > 6 ? 1 : 0) : 0;
        s = -search(depth - 1 - red, -alpha - 1, -alpha, ply + 1, true);
        if (s > alpha && red && !aborted) s = -search(depth - 1, -alpha - 1, -alpha, ply + 1, true);
        if (s > alpha && s < beta && !aborted) s = -search(depth - 1, -beta, -alpha, ply + 1, true);
      }
      unmake(m); if (aborted) return 0;
      if (s > best) {
        best = s; bm = m;
        if (s > alpha) {
          alpha = s;
          if (s >= beta) {
            if (quiet) { if (killer[ply * 2] !== m) { killer[ply * 2 + 1] = killer[ply * 2]; killer[ply * 2] = m; } const k = pc << 7 | to; hist[k] += depth * depth; if (hist[k] > 5e7) for (let j = 0; j < hist.length; j++) hist[j] >>= 1; }
            break;
          }
        }
      }
    }
    if (!legal) return chk ? -MATE + ply : 0;
    tK1[ti] = h1; tK2[ti] = h2; tM[ti] = bm; tD[ti] = Math.min(depth, 100); tF[ti] = best >= beta ? 2 : best > a0 ? 1 : 3;
    tS[ti] = best > MATE_BOUND ? best + ply : best < -MATE_BOUND ? best - ply : best;
    return best;
  }
  const hasPiece = () => { const c = side << 3; for (let s = 0; s < 120; s++) { if (s & 0x88) { s += 7; continue; } const p = bd[s]; if (p && (p & 8) === c && (p & 7) > P && (p & 7) < K) return true; } return false; };

  /**
   * Kökten arama. margin > 0 ise en iyiye "margin" kadar yakın hamlelerin GERÇEK puanı da hesaplanır.
   * Yarıda kalan derinliğin sonuçları kullanılmaz. Dönüş: puana göre sıralı [{from,to,promotion,score}].
   */
  function analyse(fen, { depth = 6, ms = 500, margin = 0, history = [] } = {}) {
    gh1 = []; gh2 = [];
    for (const f of history) { load(f); gh1.push(h1); gh2.push(h2); }
    load(fen); hist.fill(0); killer.fill(0); tK1.fill(0); tK2.fill(0); tF.fill(0);
    nodes = 0; aborted = false; deadline = Date.now() + ms;
    const raw = new Int32Array(256), n = gen(raw, false); let moves = [];
    for (let i = 0; i < n; i++) if (make(raw[i])) { unmake(raw[i]); moves.push(raw[i]); }
    if (!moves.length) return { lines: [], depth: 0, nodes: 0 };
    const sc = new Int32Array(256), tmp = Int32Array.from(moves); score(tmp, moves.length, 0, 0, sc);
    moves = moves.map((m, i) => [m, sc[i]]).sort((a, b) => b[1] - a[1]).map(x => x[0]);
    let done = moves.map(m => ({ m, s: 0 })), reached = 0;
    for (let d = 1; d <= depth && d < MAX_PLY; d++) {
      // 1. derinlik bütçeden bağımsız tamamlanır; böylece her zaman hesaplanmış bir hamle vardır.
      const limit = deadline; if (d === 1) deadline = Infinity;
      const res = []; let best = -INF;
      for (const m of moves) {
        make(m);
        const a = best === -INF ? -INF : best - margin - 1; let s;
        if (margin || best === -INF) s = -search(d - 1, -INF, -a, 1, true);
        else { s = -search(d - 1, -best - 1, -best, 1, true); if (s > best && !aborted) s = -search(d - 1, -INF, -best, 1, true); }
        unmake(m); if (aborted) break;
        res.push({ m, s }); if (s > best) best = s;
      }
      deadline = limit;
      if (aborted) break;
      res.sort((x, y) => y.s - x.s); done = res; moves = res.map(x => x.m); reached = d;
      if (Math.abs(res[0].s) > MATE_BOUND && MATE - Math.abs(res[0].s) <= d) break; // en kısa mat bulundu
      if (moves.length === 1 && d >= 4) break;
    }
    return { depth: reached, nodes, lines: done.map(({ m, s }) => ({ from: alg(m & 127), to: alg(m >> 7 & 127), promotion: m >> 14 & 7 ? CH[m >> 14 & 7] : undefined, score: s })) };
  }

  /*
   * Seviyeler 1-20: derinlik, süre ve hata payı birlikte artar.
   * pay (santipiyon): en iyi hamleye bu kadar yakın hamleler de oynanabilir; insan gibi küçük hatalar üretir.
   */
  const DEPTH = [1, 1, 2, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 8, 9, 10, 12, 14, 30];
  const LEVELS = DEPTH.map((depth, i) => ({ depth, ms: Math.round(150 + 2350 * (i / 19) ** 1.6), margin: i >= 14 ? 0 : Math.round(140 * ((14 - i) / 14) ** 1.3) }));

  function chooseMove(fen, level, history = [], rand = Math.random) {
    const L = LEVELS[Math.max(1, Math.min(20, Math.round(level) || 1)) - 1];
    const opening = +(fen.split(' ')[5] || 9) <= 4;          // açılışta hep aynı oyun oynanmasın
    const margin = Math.max(L.margin, opening ? 12 : 0);
    const { lines } = analyse(fen, { depth: L.depth, ms: L.ms, margin, history });
    if (!lines.length) return null;
    const top = lines[0].score;
    if (Math.abs(top) > MATE_BOUND) return lines[0];         // mat varsa ya da kaçınılmazsa en iyisi
    if (!margin) return lines[0];                            // pay yokken diğer puanlar kesin değil, yalnızca üst sınırdır
    const pool = lines.filter(l => top - l.score <= margin);
    const w = pool.map(l => Math.exp(-2 * (top - l.score) / (margin || 1)));
    let r = rand() * w.reduce((a, b) => a + b, 0);
    for (let i = 0; i < pool.length; i++) if ((r -= w[i]) <= 0) return pool[i];
    return pool[0];
  }
  const mateIn = s => Math.abs(s) > MATE_BOUND ? Math.sign(s) * Math.ceil((MATE - Math.abs(s)) / 2) : null;

  // Test yardımcıları
  function perft(d) { if (!d) return 1; const l = new Int32Array(256), n = gen(l, false); let c = 0; for (let i = 0; i < n; i++) if (make(l[i])) { c += perft(d - 1); unmake(l[i]); } return c; }
  const hashOf = fen => { load(fen); return h1 + ':' + h2; };
  const staticEval = fen => { load(fen); return evaluate(); };
  return { analyse, chooseMove, mateIn, LEVELS, perft: (fen, d) => { load(fen); return perft(d); }, hashOf, staticEval };
})();
/* Motoru uygulamanın worker mesajlarına bağlar. P = pakette gömülü chess.js sınıfı. */
function ce(fen, level, history) {
  const c = new P(fen), legal = c.moves({ verbose: !0 });
  if (!legal.length) return null;
  let m = null;
  try { m = SatEngine.chooseMove(fen, level, history || []); } catch (e) { console.warn('motor hatası', e); }
  /* Son güvence: hamle kural sınıfının yasal listesinde olmalı. */
  const pick = m && legal.find(l => l.from === m.from && l.to === m.to && (l.promotion || void 0) === m.promotion) || legal[0];
  const sc = m ? m.score : 0;
  return { from: pick.from, to: pick.to, promotion: pick.promotion || void 0, san: pick.san, score: c.turn() === 'w' ? sc : -sc };
}
/* Beyaz lehine + puan; mate: mata kalan hamle sayısı (beyaz mat ediyorsa +). */
function evalWhite(fen, opt) {
  const c = new P(fen), sg = c.turn() === 'w' ? 1 : -1;
  if (c.isCheckmate()) return { score: -9999 * sg, mate: -sg };
  if (c.isDraw()) return { score: 0, mate: null };
  const l = SatEngine.analyse(fen, opt).lines[0], mate = SatEngine.mateIn(l.score);
  return { score: mate === null ? l.score * sg : Math.sign(mate) * sg * 9999, mate: mate === null ? null : mate * sg };
}
function le(fen) { return evalWhite(fen, { depth: 8, ms: 160 }); }
function ue(fens, sans) {
  /* Uygulama başlangıç konumunu da gönderir: fens[0] hamle değil, başlangıç puanıdır. */
  const base = fens.length > sans.length ? 1 : 0, out = [], cap = x => Math.max(-1500, Math.min(1500, x)), opt = { depth: 7, ms: 80 };
  let prev = base ? evalWhite(fens[0], opt).score : 20;
  for (let i = base; i < fens.length; i++) {
    const color = fens[i].split(' ')[1] === 'b' ? 'w' : 'b', s = evalWhite(fens[i], opt).score;
    const loss = Math.max(0, Math.round(color === 'w' ? cap(prev) - cap(s) : cap(s) - cap(prev)));
    out.push({ moveIndex: i - base, san: sans[i - base] || '', color, evalAfter: s, cpLoss: loss, label: loss >= 260 ? 'blunder' : loss >= 120 ? 'mistake' : loss >= 60 ? 'inaccuracy' : 'good' });
    prev = s;
  }
  return out;
}
self.onmessage=e=>{let{id:t,fen:n,level:r=7,fens:i,sans:a,kind:o,history:hs}=e.data;try{if(o===`eval`&&n){self.postMessage({id:t,kind:o,evalResult:le(n)});return}if(o===`analyze`&&i&&a){self.postMessage({id:t,kind:o,analysis:ue(i,a)});return}let e=n?ce(n,r,hs):null;self.postMessage({id:t,kind:o,result:e})}catch(e){self.postMessage({id:t,kind:o,result:null,error:String(e)})}}})();