const $ = (id) => document.getElementById(id);
const icons = {
  fan: '<circle cx="12" cy="12" r="2"/><path d="M10.3 10.5C6.5 6 9.3 2 14 2c1.8 2.8 1.2 5.7-1.1 7.9M13.9 10.8c4.1-3.7 8-1.2 8.1 3.5-2.9 2-5.9 1.3-8.1-.5M13 14c3.5 4.4.9 8-3.8 8-1.7-3.1-1.1-6.1 1.2-8.1M10 13c-4.4 3.6-8 .9-8-3.7 3-1.8 6.1-1.1 8.2 1.2"/>',
  cube: '<path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10M8 4.3l9 5.1"/>',
  box: '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9"/>',
  case: '<rect x="6" y="2.5" width="12" height="19" rx="1.8"/><path d="M9 6h6M9 9h6M10 17h4"/>',
  present:
    '<rect x="2.5" y="3.5" width="19" height="13" rx="1.5"/><path d="M12 16.5v4M8 21h8"/>',
  pause:
    '<path d="M7 5h3v14H7zM14 5h3v14h-3z" fill="currentColor" stroke="none"/>',
  play: '<path d="m7 4 13 8-13 8z" fill="currentColor" stroke="none"/>',
  wind: '<path d="M3 8h11c4 0 4-6 0-6M2 12h16c4 0 4-6 0-6M5 16h8c4 0 4 6 0 6"/>',
  minus: '<path d="M5 12h14"/>',
  plus: '<path d="M5 12h14M12 5v14"/>',
  expand: '<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/>',
  scan: '<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5M7 12h10"/>',
  bulb: '<path d="M8 15c-5-4-2-12 4-12s9 8 4 12l-1 2H9zM9 20h6m-5 2h4"/>',
  ruler: '<path d="m3 15 12-12 6 6L9 21zM12 6l3 3M9 9l2 2M6 12l3 3"/>',
  bolt: '<path d="m13 2-9 12h7l-1 8 10-13h-8z"/>',
  pulse: '<path d="M2 12h5l3-8 4 16 3-8h5"/>',
  check: '<path d="m5 12 4 4 10-10"/>',
  adjust:
    '<path d="M3 6h8m5 0h5M3 12h3m5 0h10M3 18h10m5 0h3"/><circle cx="13" cy="6" r="2"/><circle cx="8" cy="12" r="2"/><circle cx="15" cy="18" r="2"/>',
  reset: '<path d="M3 9a9 9 0 1 1 1 9M3 3v6h6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
  temp: '<path d="M9 14V5a3 3 0 0 1 6 0v9a5 5 0 1 1-6 0zM12 8v9"/>',
  chip: '<rect x="5" y="5" width="14" height="14" rx="2"/><path d="M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3"/>',
};
const icon = (name) =>
  '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' +
  icons[name] +
  "</svg>";
document.querySelectorAll("[data-icon]").forEach((el) => {
  el.innerHTML = icon(el.dataset.icon);
});
const parts = {
  fan: {
    name: "Fan de gabinete",
    group: "Ventilação",
    tag: "Convecção forçada",
    code: "FAN · 120 MM",
    desc: "A ventoinha movimenta o ar pelo gabinete. Como exaustor, ela leva o ar aquecido para fora e ajuda a renovar o ar ao redor das peças.",
    spec: [
      ["ruler", "Dimensão ilustrada", "120 × 120 mm"],
      ["bolt", "Alimentação típica", "12 V CC"],
      ["pulse", "Controle neste exemplo", "PWM · 4 pinos"],
    ],
    obs: [
      "As pás curvas deslocam o ar entre as duas faces da moldura.",
      "O fan traseiro trabalha como exaustor neste gabinete. Acompanhe o ar que chega do interior e sai pela traseira.",
    ],
    alt: "Ventoinha axial preta com pás verde-lima e quatro pontos de fixação.",
    altCase:
      "Gabinete aberto com ventoinha de exaustão instalada na parte traseira.",
    label: "Rotor",
    note: "O rotor reúne o cubo e as pás. O motor faz esse conjunto girar e movimentar o ar.",
    caseLabel: "Exaustor",
    caseNote:
      "Neste arranjo, o exaustor traseiro remove ar aquecido. A direção real depende do modelo e da montagem.",
  },
  air: {
    name: "Air cooler",
    group: "Refrigeração a ar",
    tag: "Dissipador ativo",
    code: "AIR · TORRE",
    desc: "A base recebe o calor da CPU. Os tubos de calor o transportam até as aletas metálicas, onde o ar impulsionado pela ventoinha recebe esse calor.",
    spec: [
      ["chip", "Ponto de contato", "Processador"],
      ["wind", "Troca com o ar", "Aletas metálicas"],
      ["pulse", "Parte móvel", "Ventoinha"],
    ],
    obs: [
      "As aletas finas aumentam a área de contato com o ar. Observe os espaços por onde ele passa.",
      "A torre fica sobre a CPU. O fan da torre empurra ar pelas aletas em direção à exaustão traseira neste exemplo.",
    ],
    alt: "Cooler de torre com aletas metálicas, tubos de calor e ventoinha.",
    altCase:
      "Air cooler montado sobre o processador, dentro de um gabinete aberto.",
    label: "Aletas",
    note: "O calor chega às aletas pelos tubos de calor. A passagem do ar entre elas favorece a troca térmica.",
    caseLabel: "Torre",
    caseNote:
      "A base da torre encosta na CPU por meio de uma interface térmica. O ar aquecido precisa de uma saída do gabinete.",
  },
  water: {
    name: "Water cooler",
    group: "Refrigeração líquida",
    tag: "Circuito fechado · AIO",
    code: "AIO · 240 MM",
    desc: "O bloco recebe calor da CPU. A bomba faz o líquido circular até o radiador, onde as ventoinhas ajudam a transferir esse calor para o ar.",
    spec: [
      ["ruler", "Radiador ilustrado", "Classe de 240 mm"],
      ["wind", "Ventoinhas", "2 × 120 mm"],
      ["pulse", "Circulação do líquido", "Bomba"],
    ],
    obs: [
      "Siga as duas mangueiras. Uma leva o líquido ao radiador e a outra fecha o caminho de retorno.",
      "O bloco fica sobre a CPU, e o radiador ocupa o teto do gabinete. Neste arranjo, as ventoinhas expulsam o ar pelo topo.",
    ],
    alt: "Water cooler AIO com bloco, duas mangueiras e radiador de duas ventoinhas.",
    altCase: "AIO instalado com bloco na CPU e radiador no teto do gabinete.",
    label: "Radiador",
    note: "O líquido circula nos canais do radiador. O calor passa para as aletas e delas para o ar.",
    caseLabel: "Bloco",
    caseNote:
      "O bloco recebe calor da CPU e o transfere ao líquido. A bomba mantém a circulação pelo circuito.",
  },
};
let current = "fan",
  mounted = false,
  zoom = 1,
  paused = matchMedia("(prefers-reduced-motion: reduce)").matches,
  focused = false;
const pathFor = (id, inside = false) =>
  "assets/" + id + (inside ? "-case" : "") + ".webp";
$("cards").innerHTML = Object.entries(parts)
  .map(
    ([id, p]) =>
      '<button type="button" class="card" data-part="' +
      id +
      '"><span class="thumb"><img src="' +
      pathFor(id) +
      '" alt=""></span><span class="cardtext"><small>' +
      p.group +
      "</small><strong>" +
      p.name +
      '</strong></span><span class="choice">' +
      icon("check") +
      "</span></button>",
  )
  .join("");
document.querySelectorAll(".card").forEach(
  (b) =>
    (b.onclick = () => {
      current = b.dataset.part;
      zoom = 1;
      focused = false;
      renderPart();
    }),
);
const figure = document.createElement("div");
figure.className = "figure";
$("art").append(figure);
figure.append($("product"), $("flowOverlay"));
$("flowOverlay").setAttribute("viewBox", "0 0 512 512");
const rotor = document.createElementNS("http://www.w3.org/2000/svg", "svg");
rotor.setAttribute("viewBox", "0 0 512 512");
rotor.setAttribute("aria-hidden", "true");
rotor.setAttribute("class", "rotor");
figure.insertBefore(rotor, $("flowOverlay"));
const anchors = {
  fan: [0.56, 0.52],
  "fan-case": [0.21, 0.33],
  air: [0.28, 0.35],
  "air-case": [0.51, 0.36],
  water: [0.6, 0.18],
  "water-case": [0.47, 0.4],
};
const rotors = {
  fan: [[236, 237, 130, 156]],
  "fan-case": [[108, 169, 28, 53]],
  air: [[336, 209, 91, 129]],
  "air-case": [[268, 185, 39, 62]],
  water: [
    [165, 207, 78, 85],
    [332, 186, 68, 80],
  ],
  "water-case": [
    [197, 115, 49, 10],
    [304, 108, 48, 9],
  ],
};
function drawRotors(key) {
  const src = pathFor(current, mounted);
  rotor.innerHTML =
    '<defs><radialGradient id="feather"><stop offset="87%" stop-color="white"/><stop offset="100%" stop-color="black"/></radialGradient><mask id="disk" x="-1" y="-1" width="2" height="2" maskUnits="userSpaceOnUse"><circle r="1" fill="url(#feather)"/></mask></defs>' +
    rotors[key]
      .map(
        ([x, y, rx, ry]) =>
          '<g transform="translate(' +
          x +
          " " +
          y +
          ") scale(" +
          rx +
          " " +
          ry +
          ')"><g mask="url(#disk)"><g class="turn"><image href="' +
          src +
          '" x="' +
          -x / rx +
          '" y="' +
          -y / ry +
          '" width="' +
          512 / rx +
          '" height="' +
          512 / ry +
          '"/></g></g></g>',
      )
      .join("");
}
const callout = document.createElement("button");
callout.className = "callout";
figure.append(callout);
callout.onclick = () => {
  focused = !focused;
  renderNote();
};
const legend = document.createElement("div");
legend.className = "flow-legend";
$("stage").append(legend);
function renderNote() {
  const p = parts[current];
  $("observation").textContent = focused
    ? mounted
      ? p.caseNote
      : p.note
    : p.obs[+mounted];
  callout.setAttribute("aria-pressed", String(focused));
}
function renderPart() {
  const p = parts[current];
  $("product").src = pathFor(current, mounted);
  $("product").alt = mounted ? p.altCase : p.alt;
  $("name").textContent = p.name;
  $("type").textContent = p.tag;
  $("description").textContent = p.desc;
  $("stageCode").textContent = p.code;
  $("specs").innerHTML = p.spec
    .map(
      ([i, k, v]) =>
        '<div class="spec"><span>' +
        icon(i) +
        k +
        "</span><strong>" +
        v +
        "</strong></div>",
    )
    .join("");
  $("isolated").setAttribute("aria-pressed", String(!mounted));
  $("mounted").setAttribute("aria-pressed", String(mounted));
  $("stage").classList.toggle("mounted", mounted);
  document
    .querySelectorAll(".card")
    .forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.part === current)),
    );
  const key = current + (mounted ? "-case" : "");
  drawRotors(key);
  const [x, y] = anchors[key];
  callout.style.setProperty("--anchor-x", x * 100 + "%");
  callout.style.setProperty("--anchor-y", y * 100 + "%");
  sizeFigure();
  callout.textContent = mounted ? p.caseLabel : p.label;
  callout.setAttribute("aria-label", "Identificar " + callout.textContent);
  renderNote();
  renderZoom();
  renderFlow();
}
$("isolated").onclick = () => setMode(false);
$("mounted").onclick = () => setMode(true);
function setMode(value) {
  mounted = value;
  focused = false;
  zoom = 1;
  renderPart();
}
function renderZoom() {
  $("art").style.setProperty("--zoom", zoom);
  $("smaller").disabled = zoom <= 0.8;
  $("larger").disabled = zoom >= 1.6;
  callout.hidden = zoom !== 1;
}
function scaleBy(v) {
  zoom = Math.max(0.8, Math.min(1.6, Math.round((zoom + v) * 10) / 10));
  renderZoom();
}
$("larger").onclick = () => scaleBy(0.2);
$("smaller").onclick = () => scaleBy(-0.2);
function toggleBig(force) {
  const on = force ?? !$("viewer").classList.contains("big");
  $("viewer").classList.toggle("big", on);
  document.body.classList.toggle("enlarged", on);
  $("expand").setAttribute(
    "aria-label",
    on ? "Restaurar visualizador" : "Ampliar visualizador",
  );
  $("expand").setAttribute("aria-pressed", String(on));
  if (on) $("expand").focus();
}
$("expand").onclick = () => toggleBig();
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    toggleBig(false);
    if (!document.fullscreenElement) setProjection(false);
  }
});
function renderMotion() {
  $("stage").classList.toggle("paused", paused);
  $("motion").innerHTML =
    icon(paused ? "play" : "pause") +
    "<span>" +
    (paused ? "Animar vista" : "Pausar animação") +
    "</span>";
}
$("motion").onclick = () => {
  paused = !paused;
  renderMotion();
};
const flowPaths = {
  fan: [
    ["cool", "M30 330 Q129 307 204 261"],
    ["cool", "M26 351 Q133 328 211 280"],
    ["cool", "M275 222 Q385 175 478 159"],
    ["cool", "M279 241 Q385 194 480 180"],
  ],
  "fan-case": [
    ["warm", "M364 235 Q249 234 150 173 Q99 143 16 140"],
    ["warm", "M362 257 Q246 255 142 196 Q90 169 17 165"],
  ],
  air: [
    ["cool", "M493 263 Q427 247 362 224"],
    ["cool", "M494 290 Q425 273 355 249"],
    ["warm", "M164 177 Q110 151 19 127"],
    ["warm", "M162 202 Q100 174 19 153"],
  ],
  "air-case": [
    ["cool", "M408 225 Q351 217 289 193"],
    ["warm", "M235 180 Q132 150 31 147"],
    ["warm", "M232 205 Q129 176 31 173"],
  ],
  water: [
    ["warm", "M357 373 C480 331 562 179 423 124"],
    ["cool", "M421 187 C519 248 437 325 355 347"],
  ],
  "water-case": [
    ["warm", "M280 239 C338 263 375 181 373 87"],
    ["cool", "M360 88 C359 153 345 241 283 216"],
  ],
};
function renderFlow() {
  const water = current === "water";
  $("flowLabel").textContent = water ? "Circuito do líquido" : "Fluxo de ar";
  const on = $("flow").checked;
  $("stage").classList.toggle("flow-on", on);
  $("flowLines").innerHTML = flowPaths[current + (mounted ? "-case" : "")]
    .map(([c, d]) => '<path class="' + c + '" d="' + d + '"/>')
    .join("");
  legend.hidden = !on;
  legend.textContent = water
    ? "Esquema · ida ao radiador e retorno"
    : current === "fan"
      ? "Esquema · sentido do ar"
      : "Esquema · entrada e saída do ar";
}
$("flow").onchange = renderFlow;
let projection = false;
function setProjection(on) {
  projection = on;
  document.body.classList.toggle("projection", on);
  $("present").setAttribute("aria-pressed", String(on));
  $("present").querySelector("span").textContent = on
    ? "Sair do modo aula"
    : "Modo aula";
}
$("present").onclick = async () => {
  const next = !projection;
  setProjection(next);
  try {
    if (next) await document.documentElement.requestFullscreen();
    else if (document.fullscreenElement) await document.exitFullscreen();
  } catch {
    /* Keep the presentation layout when fullscreen is unavailable. */
  }
};
document.addEventListener("fullscreenchange", () =>
  setProjection(!!document.fullscreenElement),
);
const fmt = (n, digits = 0) =>
  n.toLocaleString("pt-BR", {
    maximumFractionDigits: digits,
    minimumFractionDigits: digits,
  });
function simulate() {
  const load = +$("load").value,
    limit = +$("limit").value,
    h = +$("hours").value,
    blocked = $("vent").value === "blocked",
    demand = 15 + (105 * load) / 100,
    p = Math.min(demand, limit),
    t = 25 + p * (blocked ? 0.62 : 0.42);
  $("loadOut").textContent = load + "%";
  $("limitOut").textContent = limit + " W";
  $("hoursOut").textContent = h + " h";
  $("watts").textContent = fmt(p, 1) + " W";
  $("energy").textContent = fmt((p * h) / 1000, 3) + " kWh";
  $("temp").textContent = fmt(t, 1) + " °C";
  $("thermalBar").style.width = Math.min(100, t) + "%";
  $("simExplain").textContent =
    (demand > limit
      ? "O teto de potência está ativo. Reduzi-lo diminui o calor produzido e pode limitar o desempenho. "
      : "A CPU atende à carga abaixo ou no limite de potência escolhido. ") +
    (blocked
      ? "A entrada obstruída dificulta a remoção de calor."
      : "Com as entradas livres, o ar remove calor com mais facilidade.");
}
["load", "limit", "hours", "vent"].forEach((id) => ($(id).oninput = simulate));
$("resetSim").onclick = () => {
  $("load").value = 65;
  $("limit").value = 90;
  $("hours").value = 2;
  $("vent").value = "free";
  simulate();
};
const questions = [
  {
    title: "A CPU aquece depois de alguns minutos",
    text: "Com a mesma carga de trabalho, a temperatura subiu depois que o gabinete foi colocado em um nicho fechado. Qual teste ajuda a avaliar a hipótese de pouca renovação de ar?",
    choices: [
      "Trocar a CPU e repetir a atividade.",
      "Liberar as entradas e saídas de ar e repetir a mesma carga, registrando a temperatura.",
      "Encerrar a atividade e medir a CPU em repouso.",
    ],
    answer: 1,
    reason:
      "Manter a carga e mudar apenas a ventilação torna as medições comparáveis. Uma queda de temperatura favorece a hipótese de restrição ao fluxo de ar.",
  },
  {
    title: "O líquido fechou o circuito. E o calor?",
    text: "Em um water cooler AIO, o líquido absorve energia térmica no bloco ligado à CPU. Em que ponto essa energia passa para o ar?",
    choices: [
      "No radiador, pelas aletas atravessadas pelo ar.",
      "Nas mangueiras, que expulsam o líquido aquecido do gabinete.",
      "Na fonte, que transforma o calor em eletricidade.",
    ],
    answer: 0,
    reason:
      "O líquido circula pelo radiador e transfere calor para suas aletas. O ar recebe esse calor e o líquido retorna ao bloco.",
  },
  {
    title: "Duas horas com a mesma potência",
    text: "Uma CPU mantém potência média de 60 W. Se o tempo de uso passa de uma para duas horas, o que se espera?",
    choices: [
      "A potência passa para 120 W.",
      "A temperatura de equilíbrio dobra.",
      "A energia consumida passa de 0,060 para 0,120 kWh.",
    ],
    answer: 2,
    reason:
      "Energia = potência × tempo. Com 0,060 kW durante 2 h, a CPU usa 0,120 kWh. Dobrar o tempo não exige dobrar a potência ou a temperatura.",
  },
];
let qIndex = 0,
  selected = null,
  revealed = false,
  score = 0;
function quiz() {
  const container = $("quiz");
  if (qIndex === questions.length) {
    container.innerHTML =
      '<div class="eyebrow"><b></b> DESAFIO CONCLUÍDO</div><h2>' +
      score +
      " de " +
      questions.length +
      ' respostas corretas</h2><p>Registre individualmente uma hipótese para o aquecimento de um PC, o teste que faria e a evidência que apoiaria sua conclusão.</p><button class="secondary" id="retry">' +
      icon("reset") +
      "Refazer desafio</button>";
    $("retry").onclick = () => {
      qIndex = 0;
      score = 0;
      selected = null;
      revealed = false;
      quiz();
    };
    return;
  }
  const q = questions[qIndex];
  container.innerHTML =
    '<div class="eyebrow"><b></b> SITUAÇÃO ' +
    (qIndex + 1) +
    " DE " +
    questions.length +
    "</div><h2>" +
    q.title +
    "</h2><p>" +
    q.text +
    '</p><div class="quizopts">' +
    q.choices
      .map(
        (v, i) =>
          '<button data-choice="' +
          i +
          '" aria-pressed="' +
          (selected === i) +
          '" ' +
          (revealed ? "disabled" : "") +
          ">" +
          v +
          "</button>",
      )
      .join("") +
    "</div>" +
    (revealed
      ? '<p class="feedback"><strong>' +
        (selected === q.answer
          ? "Correto. "
          : "Resposta esperada: " + q.choices[q.answer] + " ") +
        "</strong>" +
        q.reason +
        "</p>"
      : "") +
    '<button class="primary" id="respond" ' +
    (selected === null ? "disabled" : "") +
    ">" +
    (revealed
      ? qIndex === questions.length - 1
        ? "Ver resultado"
        : "Próxima situação"
      : "Conferir resposta") +
    "</button>";
  container.querySelectorAll("[data-choice]").forEach(
    (b) =>
      (b.onclick = () => {
        selected = +b.dataset.choice;
        container
          .querySelectorAll("[data-choice]")
          .forEach((el) =>
            el.setAttribute(
              "aria-pressed",
              String(+el.dataset.choice === selected),
            ),
          );
        $("respond").disabled = false;
      }),
  );
  $("respond").onclick = () => {
    if (revealed) {
      qIndex++;
      selected = null;
      revealed = false;
    } else {
      revealed = true;
      if (selected === q.answer) score++;
    }
    quiz();
    if (revealed) $("respond").focus();
  };
}
function route() {
  const id = location.hash.slice(1);
  const page = ["simulador", "desafio"].includes(id) ? id : "laboratorio";
  toggleBig(false);
  document
    .querySelectorAll(".page")
    .forEach((el) => (el.hidden = el.id !== page));
  document.querySelectorAll("[data-route]").forEach((a) => {
    if (a.dataset.route === page) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", route);
renderPart();
renderMotion();
simulate();
quiz();
route();
function sizeFigure() {
  const stage = $("stage");
  const size = Math.min(
    stage.clientWidth * 0.9,
    stage.clientHeight * (mounted ? 0.99 : 1.1),
  );
  figure.style.width = size + "px";
  figure.style.height = size + "px";
}
new ResizeObserver(sizeFigure).observe($("stage"));
sizeFigure();
