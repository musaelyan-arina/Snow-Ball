const $ = (id) => document.getElementById(id);
const shuffle = (a) => {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
// Each question has one correct option (the first one), followed by distractors.
const bank = {
  A1: [
    [
      "Grammar",
      "___ a snowman in the garden.",
      "There is",
      "There are",
      "There am",
    ],
    [
      "Grammar",
      "___ two presents under the tree.",
      "There are",
      "There is",
      "There be",
    ],
    ["Grammar", "There ___ a red scarf on the chair.", "is", "are", "am"],
    ["Grammar", "There ___ three cookies on the plate.", "are", "is", "am"],
    ["Grammar", "___ there a star on the tree?", "Is", "Are", "Am"],
    ["Grammar", "___ there any mittens in the bag?", "Are", "Is", "Am"],
    [
      "Grammar",
      "There ___ not any snowflakes on the window.",
      "are",
      "is",
      "am",
    ],
    [
      "Prepositions",
      "The cat is inside the box. It is ___ the box.",
      "in",
      "on",
      "under",
    ],
    [
      "Prepositions",
      "The star is at the top of the tree. It is ___ the other decorations.",
      "above",
      "under",
      "inside",
    ],
    [
      "Prepositions",
      "The boots are below the bench. They are ___ the bench.",
      "under",
      "on",
      "in",
    ],
    [
      "Prepositions",
      "The snowman is to the left of the house, right beside it. It is ___ the house.",
      "next to",
      "inside",
      "on top of",
    ],
    [
      "Prepositions",
      "The gift is resting on the table. It is ___ the table.",
      "on",
      "under",
      "behind",
    ],
    [
      "Prepositions",
      "The tree is in the middle, with a house on each side. It is ___ the houses.",
      "between",
      "inside",
      "above",
    ],
    [
      "Vocabulary",
      "You wear these on your hands when it is cold.",
      "mittens",
      "boots",
      "scarves",
    ],
    [
      "Vocabulary",
      "You build this with snow and a carrot.",
      "a snowman",
      "a reindeer",
      "a snowflake",
    ],
    [
      "Vocabulary",
      "You use this to slide down a snowy hill.",
      "a sled",
      "a scarf",
      "a candle",
    ],
    [
      "Vocabulary",
      "This animal has antlers and pulls Santa’s sleigh.",
      "a reindeer",
      "a penguin",
      "a rabbit",
    ],
    [
      "Vocabulary",
      "A small piece of ice that falls from the sky in winter.",
      "a snowflake",
      "a leaf",
      "a flower",
    ],
    [
      "Vocabulary",
      "You wear this around your neck.",
      "a scarf",
      "a hat",
      "a belt",
    ],
    [
      "Vocabulary",
      "You put these under the Christmas tree for your family.",
      "presents",
      "skates",
      "snowballs",
    ],
  ],
  A2: [
    [
      "Grammar",
      "___ some snow on the roof of the cottage.",
      "There is",
      "There are",
      "There have",
    ],
    [
      "Grammar",
      "There ___ any decorations on the tree yet.",
      "aren’t",
      "isn’t",
      "not are",
    ],
    [
      "Grammar",
      "Is there any hot chocolate left? — Yes, ___.",
      "there is",
      "there are",
      "it has",
    ],
    [
      "Grammar",
      "How many reindeer ___ in the picture?",
      "are there",
      "is there",
      "there are",
    ],
    [
      "Grammar",
      "There ___ a little ice on the path this morning.",
      "is",
      "are",
      "have",
    ],
    [
      "Grammar",
      "___ any children playing outside?",
      "Are there",
      "Is there",
      "There are",
    ],
    [
      "Grammar",
      "There ___ two pairs of skates by the door.",
      "are",
      "is",
      "has",
    ],
    [
      "Prepositions",
      "The fox is hidden at the back of the cottage. It is ___ the cottage.",
      "behind",
      "in front of",
      "on top of",
    ],
    [
      "Prepositions",
      "The lantern hangs directly higher than the door. It is ___ the door.",
      "above",
      "below",
      "inside",
    ],
    [
      "Prepositions",
      "The two trees stand on opposite sides of the snowman. The snowman is ___ them.",
      "between",
      "behind both",
      "above",
    ],
    [
      "Prepositions",
      "The rabbit is sitting immediately beside the basket. It is ___ the basket.",
      "next to",
      "inside",
      "underneath",
    ],
    [
      "Prepositions",
      "The presents are below the branches of the tree. They are ___ the tree.",
      "under",
      "above",
      "on top of",
    ],
    [
      "Prepositions",
      "The boy stands before the cottage door, facing it. He is ___ the cottage.",
      "in front of",
      "inside",
      "behind",
    ],
    [
      "Vocabulary",
      "A long piece of ice that hangs from a roof.",
      "an icicle",
      "a snowdrift",
      "a snowball",
    ],
    [
      "Vocabulary",
      "A house in the countryside, usually small and cosy.",
      "a cottage",
      "a factory",
      "a station",
    ],
    [
      "Vocabulary",
      "A large pile of snow made by the wind.",
      "a snowdrift",
      "an icicle",
      "a frost",
    ],
    [
      "Vocabulary",
      "A ring of leaves and branches used as a Christmas decoration.",
      "a wreath",
      "a ribbon",
      "a mitten",
    ],
    [
      "Vocabulary",
      "A light inside a small container that you can carry.",
      "a lantern",
      "a sleigh",
      "a stocking",
    ],
    [
      "Vocabulary",
      "Special boots with blades for moving across ice.",
      "ice skates",
      "snowshoes",
      "slippers",
    ],
    [
      "Vocabulary",
      "When snow becomes water because it is warmer, it ___.",
      "melts",
      "freezes",
      "falls",
    ],
  ],
};
const art = [
  [
    "Cottage",
    `<g stroke="#78594a" stroke-width="2.5" stroke-linejoin="round"><rect x="111" y="224" width="125" height="108" rx="7" fill="#c79172"/><rect x="199" y="177" width="20" height="48" fill="#a76c56"/><path d="M94 232L173 162L253 232Z" fill="#a45b59"/><path d="M94 232L173 162L253 232L238 236L173 181L110 236Z" fill="#fffaf0" stroke="none"/><rect x="158" y="274" width="30" height="58" rx="12" fill="#50746a"/><rect x="122" y="247" width="25" height="29" rx="4" fill="#ffe3a2"/><rect x="201" y="247" width="25" height="29" rx="4" fill="#ffe3a2"/><path d="M134 247V276M122 261H147M213 247V276M201 261H226" fill="none"/></g>`,
  ],
  [
    "Christmas tree",
    `<g><rect x="310" y="284" width="17" height="52" rx="3" fill="#8e6045"/><path d="M319 137L276 214H296L264 265H286L251 310H387L350 265H372L340 214H362Z" fill="#48776a" stroke="#315c51" stroke-width="3"/><path d="M282 213L319 150L354 213M275 264L319 213L362 264M264 308L319 258L374 308" fill="none" stroke="#b9d1c5" stroke-width="7" stroke-linecap="round"/><circle cx="302" cy="231" r="6" fill="#d78779"/><circle cx="338" cy="250" r="6" fill="#e3bd68"/><circle cx="293" cy="289" r="6" fill="#e3bd68"/><circle cx="350" cy="290" r="6" fill="#d78779"/><path d="M319 118l5 11 12 2-9 8 2 12-10-6-10 6 2-12-9-8 12-2Z" fill="#e6b959"/></g>`,
  ],
  [
    "Snowman",
    `<g stroke="#a6c3ca" stroke-width="2"><circle cx="245" cy="347" r="34" fill="#fffdf5"/><circle cx="245" cy="302" r="25" fill="#fffdf5"/></g><path d="M213 338L192 319M275 338L291 320" stroke="#815e4b" stroke-width="4" stroke-linecap="round"/><rect x="219" y="319" width="52" height="10" rx="5" fill="#bb6261"/><path d="M256 323V348H266V325" fill="#bb6261"/><circle cx="237" cy="298" r="2.8" fill="#354a4c"/><circle cx="253" cy="298" r="2.8" fill="#354a4c"/><path d="M245 304l18 3-18 4Z" fill="#e69a51"/><circle cx="245" cy="340" r="3" fill="#6b6259"/><circle cx="245" cy="354" r="3" fill="#6b6259"/><path d="M221 286H269L263 263H228Z" fill="#405d60"/><rect x="215" y="284" width="60" height="7" rx="3" fill="#405d60"/>`,
  ],
  [
    "Presents",
    `<g stroke="#9b6956" stroke-width="1.5"><rect x="303" y="330" width="34" height="29" rx="3" fill="#bd7771"/><path d="M320 330V359M303 343H337" stroke="#f2d89b" stroke-width="5"/><rect x="340" y="343" width="29" height="23" rx="3" fill="#86a99a"/><path d="M354 343V366M340 352H369" stroke="#f2d89b" stroke-width="4"/></g><path d="M320 330q-18-14-12-17t12 17q16-14 18-8t-18 8" fill="none" stroke="#d5ae60" stroke-width="3"/>`,
  ],
  [
    "Rabbit",
    `<g fill="#d8c6b0" stroke="#9f8977" stroke-width="2"><ellipse cx="151" cy="370" rx="22" ry="15"/><circle cx="166" cy="351" r="15"/><ellipse cx="161" cy="328" rx="6" ry="18" transform="rotate(-10 161 328)"/><ellipse cx="172" cy="328" rx="6" ry="18" transform="rotate(12 172 328)"/><circle cx="130" cy="366" r="8" fill="#fff6e8"/></g><circle cx="172" cy="349" r="2.5" fill="#4d4942"/>`,
  ],
  [
    "Lantern",
    `<path d="M89 296V365" stroke="#6c6451" stroke-width="5"/><path d="M89 296Q89 284 105 284V295" fill="none" stroke="#6c6451" stroke-width="4"/><rect x="95" y="295" width="22" height="29" rx="4" fill="#ffe3a1" stroke="#827052" stroke-width="3"/><path d="M92 295L106 285L120 295Z" fill="#827052"/><path d="M106 296V324" stroke="#827052" stroke-width="2"/>`,
  ],
  [
    "Fox",
    `<g fill="#c77c48" stroke="#935a3a" stroke-width="2"><ellipse cx="385" cy="379" rx="25" ry="15"/><path d="M364 381Q334 359 345 349Q375 354 379 379Z"/><path d="M389 368L389 345L402 353L415 345L416 367Q404 380 389 368Z"/></g><path d="M345 349Q349 365 359 369L351 354Z" fill="#fff1dc"/><path d="M392 366L402 371L413 366L402 377Z" fill="#fff1dc"/><circle cx="407" cy="361" r="2" fill="#4c4137"/>`,
  ],
  [
    "Sled",
    `<g stroke="#8a5d48" stroke-width="4" stroke-linecap="round" fill="none"><path d="M180 394H235Q244 394 244 385M190 384V394M225 384V394"/><path d="M178 382H239" stroke="#b87b65" stroke-width="9"/><path d="M238 381Q259 367 267 377" stroke-width="2"/></g>`,
  ],
  [
    "Bird",
    `<g transform="translate(270 183)"><ellipse rx="12" ry="9" fill="#b76a62"/><circle cx="9" cy="-7" r="7" fill="#b76a62"/><path d="M15-8l9 4-9 3Z" fill="#d8aa55"/><path d="M-7 0l-19-7 10 14Z" fill="#8a5150"/><ellipse cx="-2" cy="1" rx="7" ry="4" fill="#e2ac96"/><circle cx="11" cy="-9" r="1.5" fill="#354647"/></g>`,
  ],
  [
    "Moon and stars",
    `<path d="M349 58a24 24 0 1 0 28 33A26 26 0 0 1 349 58Z" fill="#f5d894"/><g fill="#fff6d8"><path d="M211 68l3 9 9 3-9 3-3 9-3-9-9-3 9-3Z"/><path d="M290 91l2 6 6 2-6 2-2 6-2-6-6-2 6-2Z"/><path d="M145 112l2 6 6 2-6 2-2 6-2-6-6-2 6-2Z"/></g>`,
  ],
];
let level,
  round = [],
  i = 0,
  score = 0,
  first = true,
  locked = false,
  done = 0,
  sound = true,
  ctx;
function tone(ok) {
  if (!sound) return;
  try {
    ctx ??= new (window.AudioContext || window.webkitAudioContext)();
    ctx.resume();
    let o = ctx.createOscillator(),
      g = ctx.createGain();
    o.type = "sine";
    o.frequency.value = ok ? 660 : 240;
    g.gain.setValueAtTime(0.055, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);
    o.connect(g);
    g.connect(ctx.destination);
    o.start();
    o.stop(ctx.currentTime + 0.23);
  } catch (e) {}
}
function show(id) {
  ["home", "game", "end"].forEach((x) =>
    $(x).classList.toggle("hidden", x !== id),
  );
}
function reset() {
  i = score = done = 0;
  locked = false;
  $("objects").innerHTML = "";
  $("globeSnow").replaceChildren();
  $("sceneLabel").textContent = "An empty winter world";
  show("home");
}
function start(l) {
  reset();
  level = l;
  let b = bank[l];
  round = shuffle([
    ...shuffle(b.filter((q) => q[0] === "Grammar")).slice(0, 4),
    ...shuffle(b.filter((q) => q[0] === "Prepositions")).slice(0, 3),
    ...shuffle(b.filter((q) => q[0] === "Vocabulary")).slice(0, 3),
  ]);
  show("game");
  load();
}
function stats() {
  $("level").textContent = level;
  $("count").textContent = `${done}/10 objects`;
  $("stars").textContent = `★ ${score}/10`;
  $("bar").style.width = done * 10 + "%";
  document
    .querySelector("[role=progressbar]")
    .setAttribute("aria-valuenow", done);
}
function load() {
  locked = false;
  first = true;
  stats();
  let q = round[i];
  $("category").textContent = `Question ${i + 1} · ${q[0]}`;
  $("question").textContent = q[1];
  $("choices").replaceChildren();
  $("feedback").textContent = "Choose the correct answer.";
  $("feedback").className = "feedback";
  $("next").disabled = true;
  $("next").textContent = i === 9 ? "Finish the globe" : "Next question";
  shuffle(q.slice(2)).forEach((a, j) => {
    let b = document.createElement("button");
    b.className = "choice";
    let k = document.createElement("span");
    k.textContent = String.fromCharCode(65 + j);
    b.append(k, document.createTextNode(a));
    b.onclick = () => answer(b, a, q[2]);
    $("choices").append(b);
  });
}
function answer(b, a, key) {
  if (locked) return;
  if (a !== key) {
    first = false;
    b.classList.add("wrong");
    b.disabled = true;
    $("feedback").className = "feedback bad";
    $("feedback").textContent =
      "Not quite. Read the sentence or clue again and try another answer.";
    tone(false);
    return;
  }
  locked = true;
  if (first) score++;
  done++;
  b.classList.add("correct");
  document.querySelectorAll(".choice").forEach((x) => (x.disabled = true));
  let [name, svg] = art[done - 1];
  let g = document.createElementNS("http://www.w3.org/2000/svg", "g");
  g.classList.add("reveal");
  g.innerHTML = svg;
  $("objects").append(g);
  $("sceneLabel").textContent = `${done}/10 · ${name} unlocked!`;
  $("feedback").className = "feedback good";
  $("feedback").textContent =
    `Correct! ${name} unlocked.${first ? " You earned a star!" : ""}`;
  stats();
  tone(true);
  $("next").disabled = false;
  if (done === 10) snowfall();
}
function snowfall() {
  $("globeSnow").replaceChildren();
  for (let n = 0; n < 65; n++) {
    let c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    c.setAttribute("cx", 45 + Math.random() * 410);
    c.setAttribute("cy", 35 + Math.random() * 380);
    c.setAttribute("r", 1.4 + Math.random() * 2.8);
    c.setAttribute("fill", "#fff");
    c.setAttribute("opacity", ".85");
    c.classList.add("flake");
    c.style.setProperty("--dur", 3 + Math.random() * 5 + "s");
    c.style.setProperty("--delay", -Math.random() * 8 + "s");
    $("globeSnow").append(c);
  }
}
$("next").onclick = () => {
  if (!locked) return;
  if (done === 10) {
    show("end");
    $("sceneLabel").textContent = "Your magical winter world is complete!";
    $("result").textContent =
      `You collected all 10 winter objects and earned ${score} out of 10 stars for first-try answers.`;
    return;
  }
  i++;
  load();
};
document
  .querySelectorAll("[data-level]")
  .forEach((b) => (b.onclick = () => start(b.dataset.level)));
$("restart").onclick = reset;
$("again").onclick = reset;
$("shake").onclick = snowfall;
$("sound").onclick = () => {
  sound = !sound;
  $("sound").textContent = sound ? "♪ Sound on" : "♪ Sound off";
  $("sound").setAttribute("aria-pressed", String(sound));
};

// Decorative snowfall. It is isolated from the game logic and ignores pointer input.
(function createWinterSnow() {
  const layer = document.getElementById("snowLayer");
  if (!layer || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    return;
  const count = window.innerWidth < 700 ? 28 : 52;
  const flakes = ["❄", "❅", "✧", "•"];
  for (let n = 0; n < count; n++) {
    const flake = document.createElement("span");
    flake.className = "snowflake";
    flake.textContent = flakes[Math.floor(Math.random() * flakes.length)];
    flake.style.setProperty("--snow-left", Math.random() * 100 + "vw");
    flake.style.setProperty("--snow-size", 5 + Math.random() * 13 + "px");
    flake.style.setProperty(
      "--snow-opacity",
      (0.28 + Math.random() * 0.62).toFixed(2),
    );
    flake.style.setProperty("--snow-duration", 9 + Math.random() * 15 + "s");
    flake.style.setProperty("--snow-delay", -Math.random() * 24 + "s");
    flake.style.setProperty("--snow-drift", -35 + Math.random() * 70 + "px");
    layer.appendChild(flake);
  }
})();
