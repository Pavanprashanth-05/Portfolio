const $ = (s) => document.querySelector(s),
  C = ["#ff3d9a", "#22e4ff", "#ffd166", "#8dff6a"],
  calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
$("#spin").innerHTML = [
  ["Code", "Java, Python"],
  ["Web", "HTML, CSS, JavaScript, React.js"],
  ["Data & ML", "Pandas, NumPy, Scikit-learn, EDA"],
  ["Database", "SQL, DBMS"],
  ["Core", "Data Structures, OOP"],
  ["Tools", "Git, GitHub, Figma"],
]
  .map(
    (s, i) =>
      `<div style="background:${C[i % 4]};transform:rotateY(${i * 60}deg) translateZ(170px)"><b>${s[0]}</b>${s[1]}</div>`,
  )
  .join("");
const T = (x, y, s, z = 12, f = "#160a3a") =>
    `<text x="${x}" y="${y}" font-size="${z}" font-weight="700" fill="${f}">${s}</text>`,
  R = (x, y, w, h, f, r = 6) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`,
  L = (d, c, w = 4) =>
    `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,
  O = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`,
  win = (t, b) =>
    R(10, 8, 300, 164, "#fff", 12) +
    R(10, 8, 300, 24, "#d7cffa", 12) +
    O(24, 20, 4, "#ff3d9a") +
    O(37, 20, 4, "#ffd166") +
    O(50, 20, 4, "#3c6") +
    T(66, 24, t, 11) +
    b;
const S = {
  map: win(
    "SafeRoute",
    R(18, 38, 284, 126, "#dff3e4") +
      L("M18 70H302M18 126H302M80 38V164M170 38V164M250 38V164", "#fff", 10) +
      L("M45 150L80 126H170V70H250L280 50", "#1c9c5a", 6) +
      L("M45 150H170L250 100L280 50", "#ff3d9a", 3) +
      O(45, 150, 8, "#2563eb") +
      '<path d="M280 56c-18-22-8-32 0-32s18 10 0 32z" fill="#e11d48"/>' +
      O(280, 35, 4, "#fff") +
      R(188, 135, 104, 22, "#e11d48") +
      T(200, 150, "⚠ SOS alert", 11, "#fff"),
  ),
  health: win(
    "Symptoms Checker",
    O(62, 70, 18, "#c98a62") +
      R(36, 90, 52, 70, "#22a6c9", 18) +
      L("M50 96q-8 40 24 34", "#333", 3) +
      O(75, 130, 6, "#888") +
      R(108, 42, 90, 22, "#ede9fe") +
      T(116, 57, "✓ Fever") +
      R(206, 42, 90, 22, "#ede9fe") +
      T(214, 57, "✓ Cough") +
      L("M108 105h35l10-25 14 50 12-35 8 10h105", "#e11d48", 3) +
      R(108, 134, 188, 28, "#dcfce7") +
      T(118, 152, "Predicted: common cold"),
  ),
  social: win(
    "SocialSync AI",
    R(22, 42, 100, 120, "#ede9fe") +
      R(30, 50, 84, 52, "#ffd166") +
      O(52, 66, 8, "#fff") +
      '<path d="M32 102l28-30 18 18 14-12 22 24z" fill="#ff7a59"/>' +
      L("M30 114h80M30 126h62", "#998", 5) +
      R(36, 136, 72, 18, "#7c3aed") +
      T(56, 149, "Publish", 11, "#fff") +
      [
        ["Instagram", "#d6249f"],
        ["Facebook", "#1877f2"],
        ["LinkedIn", "#0a66c2"],
        ["Threads", "#111"],
      ]
        .map(
          (p, i) =>
            L(
              `M124 102C150 102 150 ${55 + i * 32} 176 ${55 + i * 32}`,
              p[1],
              2,
            ) +
            R(176, 43 + i * 32, 118, 25, p[1]) +
            T(188, 60 + i * 32, p[0], 12, "#fff"),
        )
        .join(""),
  ),
  bench: win(
    "AutoBench leaderboard",
    [
      ["Random Forest", 94],
      ["XGBoost", 91],
      ["SVM", 84],
      ["Logistic Reg.", 78],
    ]
      .map(
        (m, i) =>
          T(22, 56 + i * 28, i + 1 + ". " + m[0], 11) +
          R(
            112,
            44 + i * 28,
            m[1] * 1.5,
            17,
            ["#ff3d9a", "#7c3aed", "#0891b2", "#f59e0b"][i],
          ) +
          T(118 + m[1] * 1.5, 57 + i * 28, m[1] + "%", 11),
      )
      .join("") + T(22, 164, "Sample scores  •  report.pdf ⬇", 10, "#665"),
  ),
  resume: win(
    "ResumeAI",
    R(30, 40, 120, 128, "#f4f2ff") +
      O(52, 60, 11, "#c98a62") +
      L(
        "M70 55h64M70 66h44M42 86h94M42 98h80M42 122h94M42 134h70M42 146h86",
        "#887",
        4,
      ) +
      R(40, 104, 58, 11, "#ffd16699") +
      '<circle cx="228" cy="88" r="38" fill="none" stroke="#eee" stroke-width="10"/>' +
      L("M228 50a38 38 0 1 1-37 47", "#16a34a", 10) +
      T(214, 95, "ATS", 15) +
      T(176, 148, "✓ Skills found", 11) +
      T(176, 163, "! Add a summary", 11) +
      L("M128 122l24 24", "#160a3a", 7) +
      '<circle cx="115" cy="109" r="19" fill="#22e4ff55" stroke="#160a3a" stroke-width="5"/>',
  ),
  fake: win(
    "FakeGuard",
    R(22, 40, 170, 122, "#f4f2ff") +
      T(30, 60, "BREAKING NEWS", 15, "#e11d48") +
      R(30, 68, 154, 42, "#94a3b8") +
      O(70, 84, 10, "#e2b48c") +
      R(56, 95, 28, 15, "#334") +
      L("M110 80h60M110 92h44M30 124h154M30 136h130M30 148h145", "#667", 4) +
      '<g transform="rotate(-14 130 100)">' +
      R(72, 84, 130, 34, "#fffd") +
      L("M72 84h130v34H72z", "#e11d48") +
      T(88, 108, "MISLEADING", 17, "#e11d48") +
      "</g>" +
      T(204, 56, "Sources") +
      [0, 1, 2]
        .map(
          (i) =>
            R(204, 64 + i * 32, 90, 26, "#dcfce7") +
            T(212, 81 + i * 32, "✓ Source " + (i + 1), 11),
        )
        .join(""),
  ),
  nalam: win(
    "Nalam health assistant",
    R(96, 40, 200, 26, "#7c3aed", 13) +
      T(108, 57, "I have a headache today", 11, "#fff") +
      O(34, 90, 14, "#16a34a") +
      L("M34 83v14M27 90h14", "#fff") +
      R(56, 76, 210, 54, "#e7f8ee", 13) +
      T(68, 94, "Rest and drink water. See a", 11) +
      T(68, 108, "doctor if it gets worse.", 11) +
      T(68, 123, "Source: NHS, MedlinePlus", 10, "#0a66c2") +
      R(30, 138, 262, 24, "#fee2e2") +
      T(42, 154, "⚠ Sudden or severe? Get emergency care", 11, "#b91c1c"),
  ),
};
$("#proj").innerHTML = [
  [
    "social",
    "SocialSync AI",
    "Social Media Optimisation",
    [
      "Adapts one post for Instagram, Facebook, LinkedIn and Threads",
      "Human review, unified publishing and analytics",
    ],
    "MERN, Generative AI, NLP, OAuth",
  ],
    [
    "map",
    "SafeRoute",
    "Safety-Focused Navigation",
    [
      "Fastest, safest and balanced routes for walking, biking and driving",
      "Live incident reports and SOS alerts",
    ],
    "JavaScript, Node.js, Express, Socket.IO, Leaflet",
  ],
    [
    "nalam",
    "Nalam",
    "HealthAgent AI",
    [
      "General health information from described symptoms",
      "Transformer embeddings and FAISS semantic search, citing NHS and MedlinePlus",
      "Emergency warnings and safety checks; no diagnosis or medication advice",
    ],
    "Python, Flask, HTML, CSS, JavaScript, NLP, FAISS, SQLite",
  ],
    [
    "fake",
    "FakeGuard",
    "Real-Time Misinformation Detection",
    [
      "Verifies claims against live search results with Gemini and SerpAPI",
      "Source credibility and political bias analysis with evidence links and charts",
      "Firebase sign-in and chat history",
    ],
    "Python, Flask, NLP, Gemini API, SerpAPI, Firebase",
  ],
   [
    "health",
    "Symptoms Checker",
    "Smart Health Prediction",
    [
      "Predicts diseases from symptoms",
      "Supervised learning on medical datasets",
    ],
    "Python, HTML, CSS, Machine Learning",
  ],
  [
    "bench",
    "AutoBench",
    "Autonomous ML Model Testing Sandbox",
    [
      "Automates dataset analysis, training and evaluation without manual coding",
      "Gemini API generates preprocessing and training code",
      "Model testing, leaderboard ranking and self-repair",
      "Downloadable models, source code and PDF reports",
    ],
    "Python, Machine Learning, FastAPI, React, Gemini API",
  ],
  [
    "resume",
    "ResumeAI",
    "AI-Powered Resume Analyzer",
    [
      "NLP parsing of skills, keywords and formatting",
      "ML predicts job category, rates bullet points and estimates ATS score",
      "Flags missing sections and suggests improvements",
    ],
    "Python, ML, NLP, Flask, React, Gemini API",
  ],
 
]
  .map(
    (p, i) =>
      `<div class="flip" tabindex="0" role="button" style="--c:${C[i % 4]}"><span class="in"><span><svg viewBox="0 0 320 180" role="img" aria-label="${p[1]} illustration">${S[p[0]]}</svg><h3>${p[1]}</h3><span>${p[2]}</span></span><span><h3>${p[1]}</h3><span>${p[3].map((s) => "• " + s).join("<br>")}</span><b>${p[4]}</b><button class="view mid" data-g="p" data-k="${p[1]}">View on GitHub</button></span></span></div>`,
  )
  .join("");
document.querySelectorAll(".flip").forEach(
  (b) =>
    (b.onclick = () => {
      b.classList.toggle("on");
      b.blur();
    }),
);
document.querySelectorAll(".tilt").forEach((c) => {
  c.onpointermove = (e) => {
    const r = c.getBoundingClientRect();
    c.style.transform = `perspective(700px) rotateY(${(e.clientX - r.left - r.width / 2) / 25}deg) rotateX(${-(e.clientY - r.top - r.height / 2) / 25}deg)`;
  };
  c.onpointerleave = () => (c.style.transform = "");
});
let ang = 0,
  drag = null;
const dr = $("#drum");
dr.onpointerdown = (e) => {
  drag = e.clientX;
  dr.setPointerCapture(e.pointerId);
};
dr.onpointermove = (e) => {
  if (drag !== null) {
    ang += (e.clientX - drag) * 0.5;
    drag = e.clientX;
  }
};
dr.onpointerup = dr.onpointercancel = () => (drag = null);
(function turn() {
  if (drag === null && !calm) ang += 0.3;
  $("#spin").style.transform = `translateZ(-170px) rotateY(${ang}deg)`;
  requestAnimationFrame(turn);
})();
addEventListener("click", (e) => {
  if (calm || !e.clientX || e.target.closest("#entry")) return;
  for (let i = 0; i < 10; i++) {
    const b = document.createElement("i");
    b.className = "bit";
    b.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;background:${C[i % 4]}`;
    document.body.append(b);
    const a = i * 0.63;
    b.animate(
      [
        {},
        {
          transform: `translate(${Math.cos(a) * 90}px,${Math.sin(a) * 90 + 60}px) rotate(400deg)`,
          opacity: 0,
        },
      ],
      700,
    ).onfinish = () => b.remove();
  }
});
/* glass entry */
const g = $("#glass"),
  x = g.getContext("2d");
let W,
  H,
  hits = 0,
  cells = [],
  t0 = 0,
  done = false,
  ox,
  oy;
document.body.style.overflow = "hidden";
function build(px, py) {
  W = g.width = innerWidth;
  H = g.height = innerHeight;
  ox = px ?? W / 2;
  oy = py ?? H / 2;
  const n = 16,
    R = Math.hypot(W, H),
    rad = [0, 0.05, 0.12, 0.22, 0.36, 0.56, 1.1].map((v) => v * R);
  const P = rad.map((r) =>
    Array.from({ length: n }, (_, i) => {
      const a = (i / n) * 6.283 + Math.sin(i * 7) * 0.13,
        k = r * (1 + Math.sin(i * 13 + r) * 0.14);
      return [ox + Math.cos(a) * k, oy + Math.sin(a) * k];
    }),
  );
  cells = [];
  for (let j = 0; j < rad.length - 1; j++)
    for (let i = 0; i < n; i++) {
      const p = [
        P[j][i],
        P[j + 1][i],
        P[j + 1][(i + 1) % n],
        P[j][(i + 1) % n],
      ];
      cells.push({
        p,
        j,
        i,
        cx: (p[0][0] + p[2][0]) / 2,
        cy: (p[0][1] + p[2][1]) / 2,
        s: Math.random() - 0.5,
        v: 0.5 + Math.random(),
      });
    }
}
const snap = document.createElement("canvas");
let stars = [],
  mx0 = 0,
  my0 = 0;
function size() {
  W = g.width = innerWidth;
  H = g.height = innerHeight;
  stars = Array.from({ length: 240 }, (_, i) => ({
    a: i * 2.399,
    r: 0.08 + ((i * 0.618) % 1),
    z: (i * 0.137) % 1,
  }));
}
function tech(t) {
  const s = t / 1000,
    cx = W / 2 + mx0 * 60,
    cy = H / 2 + my0 * 60,
    M = Math.max(W, H),
    hue = (i) => `hsl(${(i * 26 + s * 40) % 360} 100% 62%`;
  x.fillStyle = "#07021d";
  x.fillRect(0, 0, W, H);
  const gl = x.createRadialGradient(cx, cy, 0, cx, cy, M * 0.6);
  gl.addColorStop(0, "#7b2ff7aa");
  gl.addColorStop(1, "#07021d00");
  x.fillStyle = gl;
  x.fillRect(0, 0, W, H);
  /* hexagon wormhole */
  const ring = (i) => {
    const z = ((((i - s * 1.6) % 18) + 18) % 18) / 18 + 0.04,
      r = (M * 0.07) / z,
      tw = s * 0.3 + z * 3;
    return {
      z,
      p: Array.from({ length: 6 }, (_, k) => [
        cx + Math.cos(tw + k * 1.047) * r,
        cy + Math.sin(tw + k * 1.047) * r,
      ]),
    };
  };
  const rs = Array.from({ length: 18 }, (_, i) => ({ ...ring(i), i })).sort(
    (a, b) => b.z - a.z,
  );
  rs.forEach((q) => {
    x.strokeStyle = hue(q.i) + ` / ${Math.max(0, 1 - q.z)})`;
    x.lineWidth = Math.min(6, 0.8 / q.z);
    x.beginPath();
    q.p.forEach((v, k) => x[k ? "lineTo" : "moveTo"](...v));
    x.closePath();
    x.stroke();
    q.p.forEach((v) => {
      x.fillStyle = "#fff";
      x.beginPath();
      x.arc(v[0], v[1], Math.min(5, 0.5 / q.z), 0, 7);
      x.fill();
    });
  });
  /* light streaks */
  stars.forEach((p, i) => {
    const z = ((((p.z - s * 0.35) % 1) + 1) % 1) + 0.05,
      d = (p.r * M * 0.12) / z,
      e = d * 1.12,
      c = Math.cos(p.a),
      n = Math.sin(p.a);
    x.strokeStyle = C[i % 4];
    x.lineWidth = 1.5;
    x.beginPath();
    x.moveTo(cx + c * d, cy + n * d);
    x.lineTo(cx + c * e, cy + n * e);
    x.stroke();
  });
  /* title */
  const f = Math.min(W / 11, 110),
    y = H / 2;
  x.textAlign = "center";
  const sh = x.createRadialGradient(W / 2, y, 0, W / 2, y, f * 6);
  sh.addColorStop(0, "#07021dee");
  sh.addColorStop(1, "#07021d00");
  x.fillStyle = sh;
  x.fillRect(0, y - f * 3, W, f * 6);
  x.font = `800 ${f}px Unbounded,sans-serif`;
  [
    ["#ff3d9a", -4],
    ["#22e4ff", 4],
    ["#fff", 0],
  ].forEach(([c, o]) => {
    x.fillStyle = c;
    x.fillText("PAVANPRASHANTH", W / 2 + o, y, W * 0.92);
  });
  x.font = `500 ${f * 0.55}px Unbounded,sans-serif`;
  x.fillStyle = "#ffd166";
  x.fillText("PORTFOLIO", W / 2, y + f * 0.95);
}
addEventListener("pointermove", (e) => {
  mx0 = e.clientX / innerWidth - 0.5;
  my0 = e.clientY / innerHeight - 0.5;
});
function shards(t) {
  const d = Math.max(0, (t - t0) / 1000 - 0.15);
  x.clearRect(0, 0, W, H);
  for (const c of cells) {
    x.save();
    x.translate(
      c.cx + (c.cx - ox) * d * c.v * 3,
      c.cy + (c.cy - oy) * d * c.v * 3 + 700 * d * d,
    );
    x.rotate(c.s * d * 8);
    x.scale(Math.cos(d * c.s * 9), 1);
    x.beginPath();
    c.p.forEach((q, k) => x[k ? "lineTo" : "moveTo"](q[0] - c.cx, q[1] - c.cy));
    x.closePath();
    x.save();
    x.clip();
    x.drawImage(snap, -c.cx, -c.cy);
    x.restore();
    x.strokeStyle = C[c.i % 4];
    x.lineWidth = 2;
    x.stroke();
    x.restore();
  }
  if (d && d < 0.4) {
    x.fillStyle = `rgba(255,240,200,${0.8 - d * 2})`;
    x.fillRect(0, 0, W, H);
  }
}
function enter() {
  done = true;
  $("#entry").remove();
  document.body.style.overflow = "";
  count();
}
function blast(px, py) {
  if (t0) return;
  if (calm) return enter();
  snap.width = W;
  snap.height = H;
  snap.getContext("2d").drawImage(g, 0, 0);
  build(px, py);
  $(".door").remove();
  t0 = performance.now();
  g.animate(
    [
      { transform: "translate(12px,-8px)" },
      { transform: "translate(-11px,7px)" },
      { transform: "none" },
    ],
    300,
  );
  (function fall(t) {
    if (done) return;
    shards(t);
    t - t0 < 1600 ? requestAnimationFrame(fall) : enter();
  })(t0);
}
const E = $("#entry");
E.onclick = (e) => blast(e.clientX || undefined, e.clientY || undefined);
E.onkeydown = (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    blast();
  }
};
function count() {
  document.querySelectorAll("[data-n]").forEach((b) => {
    const n = +b.dataset.n,
      s = performance.now();
    (function u(t) {
      const v = Math.min(1, Math.max(0, (t - s) / 1200));
      b.textContent = (n * v).toFixed(n % 1 ? 1 : 0);
      v < 1 && requestAnimationFrame(u);
    })(s);
  });
}
size();
addEventListener("resize", () => {
  if (!done && !t0) size();
});
(function idle(t) {
  if (done || t0) return;
  tech(t);
  if (!calm) requestAnimationFrame(idle);
})(0);
const nm = $(".glitch"),
  fit = () => {
    nm.style.removeProperty("font-size");
    const r = document.createRange();
    r.selectNodeContents(nm);
    const k = (nm.clientWidth - 8) / r.getBoundingClientRect().width;
    if (k < 1)
      nm.style.setProperty(
        "font-size",
        parseFloat(getComputedStyle(nm).fontSize) * k + "px",
        "important",
      );
  };
document.fonts.ready.then(fit);
addEventListener("resize", fit);
/* skill sphere */
const words = [
    "Python",
    "Java",
    "React",
    "Node.js",
    "MongoDB",
    "SQL",
    "FastAPI",
    "Flask",
    "NLP",
    "Pandas",
    "NumPy",
    "Scikit-learn",
    "JavaScript",
    "Figma",
    "Git",
    "Firebase",
    "Gemini",
    "HTML",
    "CSS",
  ],
  orb = $("#orb"),
  sp = words.map((n, i) => {
    const e = document.createElement("span");
    e.textContent = n;
    e.style.color = C[i % 4];
    orb.append(e);
    return e;
  });
orb.insertAdjacentHTML(
  "afterbegin",
  '<div class="base"></div><div class="stem"></div><div class="globe">' +
    [0, 30, 60, 90, 120, 150]
      .map((a) => `<i style="--a:${a}deg"></i>`)
      .join("") +
    [
      [25, 7],
      [50, 0],
      [75, 7],
    ]
      .map(([t, l]) => `<u style="--t:${t}%;--l:${l}%"></u>`)
      .join("") +
    "</div>",
);
let ry = 0,
  rx = 0.3,
  hold = null;
orb.onpointerdown = (e) => {
  hold = [e.clientX, e.clientY];
  orb.setPointerCapture(e.pointerId);
};
orb.onpointerup = orb.onpointercancel = () => (hold = null);
orb.onpointermove = (e) => {
  if (hold) {
    ry += (e.clientX - hold[0]) * 0.01;
    rx += (e.clientY - hold[1]) * 0.01;
    hold = [e.clientX, e.clientY];
  }
};
(function roll() {
  if (!hold && !calm) ry += 0.006;
  const R = Math.min(orb.clientWidth * 0.38, 140);
  orb.style.setProperty("--d", 2 * R + "px");
  sp.forEach((e, i) => {
    const y = 1 - ((i + 0.5) / sp.length) * 2,
      r = Math.sqrt(1 - y * y),
      a = i * 2.4 + ry,
      X = Math.cos(a) * r,
      Z = Math.sin(a) * r,
      Y = y * Math.cos(rx) - Z * Math.sin(rx),
      z = y * Math.sin(rx) + Z * Math.cos(rx);
    e.style.transform = `translate(-50%,-50%) translate(${X * R}px,${Y * R}px) scale(${0.75 + z * 0.3})`;
    e.style.opacity = 0.6 + z * 0.4;
    e.style.zIndex = Math.round(z * 10) + 10;
  });
  requestAnimationFrame(roll);
})();
/* typing terminal */
const say = [
  "Full Stack Developer",
  "Java Developer",
  "Python Programmer",
  "Machine Learning Enthusiast",
  "AI & NLP Developer",
];
let li = 0,
  ch = 0;
(function type() {
  const s = say[li];
  $("#type").textContent = s.slice(0, ++ch);
  if (ch < s.length) setTimeout(type, 55);
  else
    setTimeout(() => {
      ch = 0;
      li = (li + 1) % say.length;
      type();
    }, 1600);
})();
/* circuit line + certificate deck */
const grow = () => {
  const l = $("#line"),
    r = l.getBoundingClientRect();
  l.firstElementChild.style.height =
    Math.max(0, Math.min(r.height, innerHeight * 0.75 - r.top)) + "px";
};
addEventListener("scroll", grow);
grow();
const deck = $("#deck"),
  stack = [...deck.children],
  lay = () =>
    stack.forEach((c, i) => {
      c.style.zIndex = 9 - i;
      c.style.transform = `translate(${i * 10}px,${i * 12}px) rotate(${i * 3}deg)`;
    });
lay();
deck.onclick = () => {
  stack.push(stack.shift());
  lay();
};
deck.onpointermove = (e) => {
  const r = deck.getBoundingClientRect(),
    v = (e.clientX - r.left) / r.width;
  stack[0].style.setProperty("--x", v * 100 + "%");
  stack[0].style.transform = `rotateY(${(v - 0.5) * 24}deg)`;
};
deck.onpointerleave = lay;
/* 3D scene */
try {
  const r = new THREE.WebGLRenderer({
      canvas: $("#bg"),
      alpha: true,
      antialias: true,
    }),
    sc = new THREE.Scene(),
    cam = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
  cam.position.z = 14;
  const G = [
    new THREE.TorusKnotGeometry(1, 0.32, 90, 12),
    new THREE.IcosahedronGeometry(1.2),
    new THREE.OctahedronGeometry(1.2),
    new THREE.TorusGeometry(1, 0.35, 12, 40),
    new THREE.BoxGeometry(1.4, 1.4, 1.4),
  ];
  sc.add(new THREE.AmbientLight(0xffffff, 0.5));
  const l = new THREE.DirectionalLight(0xffffff, 0.9);
  l.position.set(3, 5, 6);
  sc.add(l);
  const O = Array.from({ length: 16 }, (_, i) => {
    const m = new THREE.Mesh(
      G[i % 5],
      new THREE.MeshPhongMaterial({
        color: C[i % 4],
        shininess: 90,
        flatShading: true,
        transparent: true,
        opacity: 0.65,
        wireframe: i % 3 == 0,
      }),
    );
    m.position.set(
      (i % 2 ? 1 : -1) * (5 + Math.random() * 7),
      14 - i * 2.2 + Math.random() * 3,
      -Math.random() * 9,
    );
    m.scale.setScalar(0.5 + Math.random() * 0.6);
    sc.add(m);
    return m;
  });
  const size = () => {
    r.setPixelRatio(Math.min(devicePixelRatio, 2));
    r.setSize(innerWidth, innerHeight, false);
    cam.aspect = innerWidth / innerHeight;
    cam.updateProjectionMatrix();
  };
  size();
  addEventListener("resize", size);
  let mx = 0;
  addEventListener("pointermove", (e) => (mx = e.clientX / innerWidth - 0.5));
  (function loop() {
    O.forEach((m, i) => {
      if (!calm) {
        m.rotation.x += 0.004 + i * 0.0002;
        m.rotation.y += 0.007;
      }
    });
    cam.position.x += (mx * 3 - cam.position.x) * 0.04;
    cam.position.y = -scrollY / 120;
    r.render(sc, cam);
    requestAnimationFrame(loop);
  })();
} catch (e) {}

document.querySelectorAll(".flip").forEach(
  (c) =>
    (c.onkeydown = (e) => {
      if (e.target === c && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        c.classList.toggle("on");
      }
    }),
);
const box = $("#box"),
  shut = () => (box.hidden = true);
box.querySelector("button").onclick = shut;
addEventListener("keydown", (e) => e.key === "Escape" && shut());
document.querySelectorAll(".view").forEach(
  (v) =>
    (v.onclick = (e) => {
      e.stopPropagation();
      const { g: type, k } = v.dataset,
        src = (
          type === "p"
            ? GITHUB_LINKS
            : type === "c"
              ? CERTIFICATE_IMAGES
              : INTERNSHIP_IMAGES
        )[k];
      /* Several files for one card: show a button for each */
      if (Array.isArray(src)) {
        const note = box.querySelector("p");
        box.querySelector("img").hidden = true;
        note.replaceChildren(
          ...src.map((file) => {
            const a = document.createElement("a");
            a.className = "btn";
            a.href = file;
            a.target = "_blank";
            a.rel = "noopener";
            a.textContent = file.split("/").pop().replace(/\.\w+$/, "");
            return a;
          }),
        );
        box.hidden = false;
        return;
      }
      if (src && (type === "p" || src.toLowerCase().endsWith(".pdf"))) {
        window.open(src, "_blank", "noopener");
        return;
      }
      const im = box.querySelector("img"),
        note = box.querySelector("p");
      im.hidden = !src;
      note.textContent = src
        ? ""
        : type === "p"
          ? "GitHub link will be added soon."
          : "Certificate image will be added soon.";
      im.onerror = () => {
        im.hidden = true;
        note.textContent = "The image could not be loaded.";
      };
      if (src) im.src = src;
      box.hidden = false;
    }),
);
const link = () => {
  const su = encodeURIComponent("Opportunity for Pavanprashanth"),
    body = encodeURIComponent($("#msg").value + "\n\nFrom: " + $("#who").value);
  $("#mail").href =
    `mailto:mpavanprashanth@gmail.com?subject=${su}&body=${body}`;
  $("#gmail").href =
    `https://mail.google.com/mail/?view=cm&fs=1&to=mpavanprashanth@gmail.com&su=${su}&body=${body}`;
};
$("#who").oninput = $("#msg").oninput = link;
link();
