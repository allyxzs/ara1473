// pagina.ts — trilingual twin-star-reticle page (EN default, PT, ES).
// Dark premium glass dashboard, rose neon #fca5a5, no external assets.
export const DICIONARIOS = {
  en: {
    title: "Double Star Splitter", tagline: "Will your telescope split this pair tonight?",
    reticle: "Twin-star reticle", separationVisual: "Star spacing mirrors the separation (log scale)",
    aperture: "Aperture (mm)", separation: "Separation (arcsec)",
    magPrimary: "Primary magnitude", magSecondary: "Companion magnitude",
    seeing: "Seeing (arcsec)", focal: "Focal length (mm)", eyepiece: "Eyepiece (mm)",
    verdict: "Verdict", split: "Split", marginal: "Marginal", unresolved: "Unresolved",
    easy: "easy", clean: "clean", score: "Split score",
    dawes: "Dawes limit", rayleigh: "Rayleigh criterion",
    effective: "Effective limit", minRecommended: "Min. recommended separation",
    deltaMag: "Magnitude difference", penalty: "Contrast penalty",
    magnification: "Magnification", exitPupil: "Exit pupil",
    recommendedMag: "Recommended magnification", limitingMag: "Limiting magnitude",
    companionVisible: "Companion visible", yes: "yes", no: "no",
    tableTitle: "Common apertures for this pair", tableAperture: "Aperture",
    demoTitle: "Fictional demo pairs (127 mm)", controls: "Telescope & pair",
    results: "Resolution readout", arcsec: "arcsec",
    note: "Rules of thumb: Dawes 116/D, Rayleigh 138/D, seeing and a contrast penalty for unequal magnitudes. Optics, collimation and the observer still decide at the eyepiece.",
    local: "Local & private · 127.0.0.1:14730 · no network, no telemetry",
    recWaitSeeing: "Wait for a steadier night — seeing is the bottleneck.",
    recLarger: "A larger aperture is needed for this pair.",
    recHigherMag: "Try higher magnification and averted vision.",
    recGlare: "Unequal pair: expect glare from the primary.",
    recBelowLimit: "Companion is below the limiting magnitude.",
    recTooMuchMag: "Magnification is above the useful maximum.",
    recMoreMag: "Increase magnification toward the recommended value.",
    recEasy: "Easy target — low power will frame it beautifully.",
    recGo: "Good conditions — go observe.",
  },
  pt: {
    title: "Divisor de Estrelas Duplas", tagline: "Seu telescópio separa este par esta noite?",
    reticle: "Retículo de estrelas gêmeas", separationVisual: "A distância entre as estrelas reflete a separação (escala log)",
    aperture: "Abertura (mm)", separation: "Separação (seg. de arco)",
    magPrimary: "Magnitude da primária", magSecondary: "Magnitude da companheira",
    seeing: "Seeing (seg. de arco)", focal: "Distância focal (mm)", eyepiece: "Ocular (mm)",
    verdict: "Veredito", split: "Separa", marginal: "Marginal", unresolved: "Não separa",
    easy: "fácil", clean: "limpo", score: "Índice de separação",
    dawes: "Limite de Dawes", rayleigh: "Critério de Rayleigh",
    effective: "Limite efetivo", minRecommended: "Separação mínima recomendada",
    deltaMag: "Diferença de magnitude", penalty: "Penalidade de contraste",
    magnification: "Ampliação", exitPupil: "Pupila de saída",
    recommendedMag: "Ampliação recomendada", limitingMag: "Magnitude limite",
    companionVisible: "Companheira visível", yes: "sim", no: "não",
    tableTitle: "Aberturas comuns para este par", tableAperture: "Abertura",
    demoTitle: "Pares fictícios da demo (127 mm)", controls: "Telescópio e par",
    results: "Leitura de resolução", arcsec: "seg. de arco",
    note: "Regras práticas: Dawes 116/D, Rayleigh 138/D, seeing e penalidade de contraste para magnitudes desiguais. Ótica, colimação e o observador ainda decidem na ocular.",
    local: "Local e privado · 127.0.0.1:14730 · sem rede, sem telemetria",
    recWaitSeeing: "Espere uma noite mais estável — o seeing é o gargalo.",
    recLarger: "É preciso uma abertura maior para este par.",
    recHigherMag: "Tente ampliação maior e visão periférica.",
    recGlare: "Par desigual: espere brilho excessivo da primária.",
    recBelowLimit: "A companheira está abaixo da magnitude limite.",
    recTooMuchMag: "A ampliação está acima do máximo útil.",
    recMoreMag: "Aumente a ampliação rumo ao valor recomendado.",
    recEasy: "Alvo fácil — baixa ampliação enquadra lindamente.",
    recGo: "Boas condições — vá observar.",
  },
  es: {
    title: "Divisor de Estrellas Dobles", tagline: "¿Tu telescopio separará este par esta noche?",
    reticle: "Retículo de estrellas gemelas", separationVisual: "La distancia entre estrellas refleja la separación (escala log)",
    aperture: "Apertura (mm)", separation: "Separación (seg. de arco)",
    magPrimary: "Magnitud de la primaria", magSecondary: "Magnitud de la compañera",
    seeing: "Seeing (seg. de arco)", focal: "Distancia focal (mm)", eyepiece: "Ocular (mm)",
    verdict: "Veredicto", split: "Separa", marginal: "Marginal", unresolved: "No separa",
    easy: "fácil", clean: "limpio", score: "Índice de separación",
    dawes: "Límite de Dawes", rayleigh: "Criterio de Rayleigh",
    effective: "Límite efectivo", minRecommended: "Separación mínima recomendada",
    deltaMag: "Diferencia de magnitud", penalty: "Penalización de contraste",
    magnification: "Aumento", exitPupil: "Pupila de salida",
    recommendedMag: "Aumento recomendado", limitingMag: "Magnitud límite",
    companionVisible: "Compañera visible", yes: "sí", no: "no",
    tableTitle: "Aperturas comunes para este par", tableAperture: "Apertura",
    demoTitle: "Pares ficticios de la demo (127 mm)", controls: "Telescopio y par",
    results: "Lectura de resolución", arcsec: "seg. de arco",
    note: "Reglas prácticas: Dawes 116/D, Rayleigh 138/D, seeing y penalización de contraste para magnitudes desiguales. La óptica, la colimación y el observador aún deciden en el ocular.",
    local: "Local y privado · 127.0.0.1:14730 · sin red, sin telemetría",
    recWaitSeeing: "Espera una noche más estable: el seeing es el cuello de botella.",
    recLarger: "Se necesita una apertura mayor para este par.",
    recHigherMag: "Prueba más aumento y visión periférica.",
    recGlare: "Par desigual: espera deslumbramiento de la primaria.",
    recBelowLimit: "La compañera está por debajo de la magnitud límite.",
    recTooMuchMag: "El aumento supera el máximo útil.",
    recMoreMag: "Sube el aumento hacia el valor recomendado.",
    recEasy: "Objetivo fácil: poco aumento lo encuadra de maravilla.",
    recGo: "Buenas condiciones: a observar.",
  },
} as const;

export function paginaHtml(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 1473 · Double Star Splitter</title>
<style>
:root{--rose:#fca5a5;--rose2:#f87171;--amber:#fbbf24;--sky:#7dd3fc;--bg:#120608;--card:rgba(255,235,238,.055);--line:rgba(252,165,165,.22);--txt:#fff1f2;--mut:#c99aa1}
*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:var(--txt);
background:radial-gradient(900px 520px at 18% -10%,rgba(248,113,113,.28),transparent 60%),radial-gradient(800px 500px at 95% 0%,rgba(251,191,36,.14),transparent 55%),var(--bg);min-height:100vh}
.wrap{max-width:1180px;margin:0 auto;padding:22px 18px 40px}
header{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between}
.brand{display:flex;gap:14px;align-items:center;min-width:0}
.badge{width:52px;height:52px;border-radius:16px;background:linear-gradient(140deg,rgba(252,165,165,.35),rgba(248,113,113,.08));border:1px solid var(--line);display:grid;place-items:center;font-weight:800;color:var(--rose)}
h1{margin:0;font-size:clamp(24px,4vw,38px);letter-spacing:-.02em}
.tag{color:var(--mut);margin-top:2px}
.langs{display:flex;gap:6px;background:var(--card);border:1px solid var(--line);border-radius:999px;padding:5px;backdrop-filter:blur(10px)}
.langs button{border:0;background:transparent;color:var(--mut);padding:7px 16px;border-radius:999px;font-weight:700;cursor:pointer}
.langs button.on{background:var(--rose);color:#2a0a0d}
.grid{display:grid;grid-template-columns:minmax(300px,1.05fr) minmax(300px,1fr);gap:16px;margin-top:18px}
@media(max-width:820px){.grid{grid-template-columns:1fr}}
.card{background:var(--card);border:1px solid var(--line);border-radius:24px;padding:18px;backdrop-filter:blur(12px);box-shadow:0 18px 50px rgba(0,0,0,.35)}
.card h2{margin:0 0 12px;font-size:15px;text-transform:uppercase;letter-spacing:.12em;color:var(--rose)}
.reticle{display:block;width:100%;height:auto;max-width:460px;margin:0 auto}
.caption{text-align:center;color:var(--mut);font-size:13px;margin-top:6px}
.verdictRow{display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;margin-top:14px}
.verdict{font-size:clamp(30px,5vw,46px);font-weight:850;letter-spacing:-.02em}
.scoreRing{text-align:center}.scoreRing b{font-size:34px;color:var(--rose)}
.scoreRing span{display:block;color:var(--mut);font-size:12px;text-transform:uppercase;letter-spacing:.1em}
label{display:block;color:var(--mut);font-size:13px;margin:12px 0 5px}
input[type=number]{width:100%;background:rgba(0,0,0,.35);border:1px solid var(--line);border-radius:12px;color:var(--txt);padding:10px 12px;font-size:16px}
input[type=range]{width:100%;accent-color:var(--rose2)}
.two{display:grid;grid-template-columns:1fr 1fr;gap:12px}
@media(max-width:480px){.two{grid-template-columns:1fr}}
.nums{display:grid;grid-template-columns:repeat(auto-fit,minmax(128px,1fr));gap:10px;margin-top:14px}
.num{background:rgba(0,0,0,.28);border:1px solid var(--line);border-radius:16px;padding:12px}
.num b{font-size:23px;display:block}.num span{color:var(--mut);font-size:12px}
table{width:100%;border-collapse:collapse;font-size:14px}
th,td{padding:8px 6px;text-align:right;border-bottom:1px solid rgba(252,165,165,.13)}
th:first-child,td:first-child{text-align:left}th{color:var(--mut);font-weight:600}
.pill{display:inline-block;padding:2px 10px;border-radius:999px;font-size:12px;font-weight:700}
.p-split{background:rgba(252,165,165,.22);color:var(--rose)}
.p-marginal{background:rgba(251,191,36,.18);color:var(--amber)}
.p-unresolved{background:rgba(148,163,184,.18);color:#cbd5e1}
.chips{display:flex;flex-wrap:wrap;gap:8px}
.chips button{background:rgba(0,0,0,.3);border:1px solid var(--line);color:var(--txt);border-radius:999px;padding:8px 14px;cursor:pointer;font-weight:600}
.chips button:hover{border-color:var(--rose)}
.rec{margin-top:14px;color:#fde8e9;background:rgba(248,113,113,.1);border:1px solid var(--line);border-radius:16px;padding:12px 14px}
footer{color:var(--mut);font-size:13px;margin-top:18px;line-height:1.55}
</style>
</head>
<body>
<div class="wrap">
<header>
  <div class="brand"><div class="badge">1473</div>
    <div><h1>ARA 1473 · <span data-i18n="title"></span></h1><div class="tag" data-i18n="tagline"></div></div>
  </div>
  <nav class="langs" aria-label="Language">
    <button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button>
  </nav>
</header>

<div class="grid">
  <section class="card">
    <h2 data-i18n="reticle"></h2>
    <svg class="reticle" viewBox="0 0 380 380" role="img" aria-label="Twin star reticle">
      <defs>
        <radialGradient id="starA"><stop offset="0%" stop-color="#ffffff"/><stop offset="35%" stop-color="#fca5a5"/><stop offset="100%" stop-color="rgba(248,113,113,0)"/></radialGradient>
        <radialGradient id="starB"><stop offset="0%" stop-color="#ffffff"/><stop offset="35%" stop-color="#fde68a"/><stop offset="100%" stop-color="rgba(251,191,36,0)"/></radialGradient>
      </defs>
      <circle cx="190" cy="190" r="176" fill="rgba(0,0,0,.45)" stroke="#fca5a5" stroke-opacity=".55" stroke-width="2"/>
      <circle cx="190" cy="190" r="128" fill="none" stroke="#fca5a5" stroke-opacity=".28"/>
      <circle cx="190" cy="190" r="80" fill="none" stroke="#fca5a5" stroke-opacity=".2"/>
      <circle cx="190" cy="190" r="38" fill="none" stroke="#fca5a5" stroke-opacity=".16"/>
      <g stroke="#fca5a5" stroke-opacity=".5">
        <line x1="190" y1="8" x2="190" y2="52"/><line x1="190" y1="328" x2="190" y2="372"/>
        <line x1="8" y1="190" x2="52" y2="190"/><line x1="328" y1="190" x2="372" y2="190"/>
        <line x1="70" y1="190" x2="150" y2="190" stroke-dasharray="4 7"/>
        <line x1="230" y1="190" x2="310" y2="190" stroke-dasharray="4 7"/>
      </g>
      <line id="linkLine" stroke="#fca5a5" stroke-opacity=".45" stroke-dasharray="3 6"/>
      <circle id="haloA" fill="url(#starA)" opacity=".85"/>
      <circle id="haloB" fill="url(#starB)" opacity=".85"/>
      <circle id="coreA" fill="#fff"/>
      <circle id="coreB" fill="#fff7ed"/>
    </svg>
    <div class="caption" data-i18n="separationVisual"></div>
    <div class="verdictRow">
      <div><div style="color:var(--mut);font-size:12px;text-transform:uppercase;letter-spacing:.12em" data-i18n="verdict"></div>
      <div class="verdict" id="verdictOut">—</div></div>
      <div class="scoreRing"><b id="scoreOut">—</b><span data-i18n="score"></span></div>
    </div>
    <div class="rec" id="recOut"></div>
  </section>

  <section class="card">
    <h2 data-i18n="controls"></h2>
    <label><span data-i18n="aperture"></span>: <b id="apertureVal">127</b></label>
    <input type="range" id="aperture" min="40" max="400" step="1" value="127">
    <div class="two">
      <div><label data-i18n="separation"></label><input type="number" id="separation" step="0.1" min="0.1" value="4.6"></div>
      <div><label data-i18n="seeing"></label><input type="number" id="seeing" step="0.1" min="0.2" max="15" value="2.0"></div>
      <div><label data-i18n="magPrimary"></label><input type="number" id="mag1" step="0.1" value="4.2"></div>
      <div><label data-i18n="magSecondary"></label><input type="number" id="mag2" step="0.1" value="4.8"></div>
      <div><label data-i18n="focal"></label><input type="number" id="focal" step="10" value="1000"></div>
      <div><label data-i18n="eyepiece"></label><input type="number" id="eyepiece" step="1" value="10"></div>
    </div>
    <h2 style="margin-top:20px" data-i18n="results"></h2>
    <div class="nums" id="nums"></div>
  </section>
</div>

<section class="card" style="margin-top:16px">
  <h2 data-i18n="demoTitle"></h2>
  <div class="chips" id="chips"></div>
</section>

<section class="card" style="margin-top:16px">
  <h2 data-i18n="tableTitle"></h2>
  <div style="overflow-x:auto"><table>
    <thead><tr><th data-i18n="tableAperture"></th><th data-i18n="dawes"></th><th data-i18n="rayleigh"></th><th data-i18n="verdict"></th></tr></thead>
    <tbody id="tbody"></tbody>
  </table></div>
</section>

<footer><div data-i18n="note"></div><div data-i18n="local" style="margin-top:6px"></div></footer>
</div>
<script id="i18n-data" type="application/json">${JSON.stringify(DICIONARIOS)}</script>
<script>
var DICT = JSON.parse(document.getElementById("i18n-data").textContent);
var lang = localStorage.getItem("ara1473-lang") || "en";
if (!DICT[lang]) lang = "en";
var DEMO = [
  {name:"Alma Twins",sep:14.0,m1:3.1,m2:5.4,seeing:2.0,eye:10},
  {name:"Rosa Pair",sep:4.6,m1:4.2,m2:4.8,seeing:2.0,eye:10},
  {name:"Ember Duo",sep:2.3,m1:5.0,m2:5.6,seeing:1.6,eye:6},
  {name:"Glare Test",sep:3.1,m1:2.4,m2:7.9,seeing:1.8,eye:6},
  {name:"Needle Pair",sep:0.9,m1:6.1,m2:6.4,seeing:1.4,eye:4},
  {name:"Wide Meadow",sep:34.0,m1:5.8,m2:6.9,seeing:2.6,eye:25}
];
function $(id){return document.getElementById(id)}
function val(id,fb){var v=parseFloat($(id).value);return isFinite(v)?v:fb}
function verdictOf(sep,limit){var r=sep/limit;return r>=1?"split":(r>=0.65?"marginal":"unresolved")}
function compute(){
  var D=val("aperture",127),sep=Math.max(0.05,val("separation",4.6)),
      seeing=Math.max(0.2,val("seeing",2)),m1=val("mag1",4.2),m2=val("mag2",4.8),
      focal=val("focal",1000),eye=Math.max(1,val("eyepiece",10));
  var daw=116/D,ray=138/D,dm=Math.abs(m2-m1),pen=1+0.45*Math.max(0,dm);
  var eff=Math.max(daw*pen,seeing),ratio=sep/eff,verd=verdictOf(sep,eff);
  var grade=ratio>=1.8?"easy":(ratio>=1?"clean":verd);
  var mag=focal/eye,exit=D/mag,lim=2.7+5*Math.log10(D);
  var recMag=Math.min(2*D,Math.max(D/7,180/sep));
  var score=Math.round(100/(1+Math.exp(-2.2*(ratio-1))));
  return {D:D,sep:sep,seeing:seeing,m1:m1,m2:m2,daw:daw,ray:ray,dm:dm,pen:pen,
    eff:eff,ratio:ratio,verd:verd,grade:grade,mag:mag,exit:exit,lim:lim,
    recMag:recMag,score:score,visible:Math.max(m1,m2)<=lim};
}
function recKey(r){
  if(r.verd==="unresolved")return r.seeing>r.daw*r.pen?"recWaitSeeing":"recLarger";
  if(r.verd==="marginal")return "recHigherMag";
  if(r.dm>=2.5)return "recGlare";
  if(!r.visible)return "recBelowLimit";
  if(r.mag>2*r.D)return "recTooMuchMag";
  if(r.grade==="easy")return "recEasy";
  return "recGo";
}
function render(){
  var d=DICT[lang],r=compute();
  document.documentElement.lang=lang==="pt"?"pt-BR":lang;
  document.querySelectorAll("[data-i18n]").forEach(function(el){el.textContent=d[el.dataset.i18n]||el.dataset.i18n});
  document.querySelectorAll("[data-lang]").forEach(function(b){b.classList.toggle("on",b.dataset.lang===lang)});
  $("apertureVal").textContent=r.D;
  var vOut=$("verdictOut");
  vOut.textContent=d[r.verd]+(r.grade==="easy"||r.grade==="clean"?" · "+d[r.grade]:"");
  vOut.style.color=r.verd==="split"?"#fca5a5":(r.verd==="marginal"?"#fbbf24":"#cbd5e1");
  $("scoreOut").textContent=r.score;
  $("recOut").textContent=d[recKey(r)];
  var items=[
    [r.daw.toFixed(2)+'″',d.dawes],[r.ray.toFixed(2)+'″',d.rayleigh],
    [r.eff.toFixed(2)+'″',d.effective],[(r.eff*1.15).toFixed(2)+'″',d.minRecommended],
    [r.dm.toFixed(1),d.deltaMag],["×"+r.pen.toFixed(2),d.penalty],
    [Math.round(r.mag)+"×",d.magnification],[r.exit.toFixed(1)+" mm",d.exitPupil],
    [Math.round(r.recMag)+"×",d.recommendedMag],[r.lim.toFixed(1),d.limitingMag],
    [r.visible?d.yes:d.no,d.companionVisible]
  ];
  $("nums").innerHTML=items.map(function(it){
    return '<div class="num"><b>'+it[0]+'</b><span>'+it[1]+'</span></div>'}).join("");
  var rows=[60,80,100,127,150,200,254,300].map(function(a){
    var v=verdictOf(r.sep,Math.max(116/a*r.pen,r.seeing));
    return "<tr><td>"+a+" mm</td><td>"+(116/a).toFixed(2)+'″</td><td>'+(138/a).toFixed(2)+
      '″</td><td><span class="pill p-'+v+'">'+d[v]+"</span></td></tr>"}).join("");
  $("tbody").innerHTML=rows;
  // Reticle: log-scaled spacing, star size by magnitude, halo by seeing.
  var dist=Math.min(300,26+118*Math.log10(1+r.sep));
  var ang=-0.49,dx=Math.cos(ang)*dist/2,dy=Math.sin(ang)*dist/2;
  var ax=190-dx,ay=190-dy,bx=190+dx,by=190+dy;
  var ra=Math.max(4,Math.min(15,17-1.7*r.m1)),rb=Math.max(3,Math.min(13,17-1.7*r.m2));
  var halo=2.2+r.seeing*1.5;
  function setStar(haloId,coreId,x,y,rad){
    var h=$(haloId),c=$(coreId);
    h.setAttribute("cx",x);h.setAttribute("cy",y);h.setAttribute("r",rad*halo);
    c.setAttribute("cx",x);c.setAttribute("cy",y);c.setAttribute("r",Math.max(2,rad*0.42));
  }
  setStar("haloA","coreA",ax,ay,ra);setStar("haloB","coreB",bx,by,rb);
  var ln=$("linkLine");
  ln.setAttribute("x1",ax);ln.setAttribute("y1",ay);ln.setAttribute("x2",bx);ln.setAttribute("y2",by);
}
var chips=$("chips");
DEMO.forEach(function(p){
  var b=document.createElement("button");b.textContent=p.name+" · "+p.sep+'″';
  b.onclick=function(){
    $("aperture").value=127;$("separation").value=p.sep;$("seeing").value=p.seeing;
    $("mag1").value=p.m1;$("mag2").value=p.m2;$("focal").value=1000;$("eyepiece").value=p.eye;
    render();
  };
  chips.appendChild(b);
});
["aperture","separation","seeing","mag1","mag2","focal","eyepiece"].forEach(function(id){
  $(id).addEventListener("input",render);
});
document.querySelectorAll("[data-lang]").forEach(function(b){
  b.onclick=function(){lang=b.dataset.lang;localStorage.setItem("ara1473-lang",lang);render()};
});
render();
</script>
</body>
</html>
`;
}
