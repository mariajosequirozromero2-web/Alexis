
/* HUELLAS: NAVEGACIÓN */
"use strict";

const views = document.querySelectorAll(".view");
const navLinks = document.querySelectorAll(".nav-link");

function showView(id) {
  views.forEach(view => {
    const isCurrent = view.id === id;
    view.classList.toggle("active", isCurrent);
    view.hidden = !isCurrent;
  });

  navLinks.forEach(link =>
    link.classList.toggle("active", link.dataset.go === id)
  );

  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => showView(button.dataset.go));
});

/* ==================================================
   ÁRBOL 1: HUELLAS
================================================== */

const actionColors = {
  "Gratitud": "#e66db7",
  "Respeto": "#58b8e4",
  "Solidaridad": "#4fc6a2",
  "Responsabilidad": "#e6ad55",
  "Amabilidad": "#a88aff",
  "Cuidado ambiental": "#4fc6a2"
};

const actionForm = document.getElementById("actionForm");
const actionFeed = document.getElementById("feed");
const actionCount = document.getElementById("count");

let sharedActions = 0;
let accepted = 0;
let completedChallenges = 0;

function addActionLeaf(value) {
  const crown = document.getElementById("treeCrown");
  const leaf = document.createElement("button");

  leaf.type = "button";
  leaf.className = "action-leaf";
  leaf.textContent = "✦";
  leaf.style.left = (12 + Math.random() * 76) + "%";
  leaf.style.top = (12 + Math.random() * 68) + "%";
  leaf.style.background = actionColors[value] || "#a78bfa";
  leaf.setAttribute("aria-label", "Hoja de " + value);
  leaf.title = "Representa " + value;

  leaf.addEventListener("click", () => {
    document.getElementById("treeMsg").textContent =
      "Esta hoja representa " + value +
      ". ¡Gracias por cultivar algo positivo!";
  });

  crown.appendChild(leaf);

  document.getElementById("treeMsg").textContent =
    "¡Una nueva hoja de " + value + " ha crecido!";
}

actionForm.addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const value = document.getElementById("value").value;
  const action = document.getElementById("action").value.trim();

  if (!name || !value || !action) return;

  const card = document.createElement("article");
  const title = document.createElement("b");
  const description = document.createElement("p");
  const meta = document.createElement("small");

  title.textContent =
    "✦ " + name + " dejó una huella de " + value.toLowerCase();

  description.textContent = "“" + action + "”";
  meta.textContent = "Comunidad ITACE · " + value;

  card.append(title, description, meta);
  actionFeed.prepend(card);

  addActionLeaf(value);

  sharedActions++;
  actionCount.textContent = sharedActions;

  document.getElementById("actionFeedback").textContent =
    "¡Tu acción ya forma parte del árbol! 🌱";

  actionForm.reset();
});

/* RETOS CON SEGUIMIENTO */

document.querySelectorAll("[data-challenge]").forEach(button => {
  button.addEventListener("click", () => {
    if (button.dataset.accepted === "yes") return;

    const challenge = button.dataset.challenge;
    const list = document.getElementById("acceptedChallenges");

    button.dataset.accepted = "yes";
    button.textContent = "✓ Reto aceptado";
    button.closest(".challenge-card").classList.add("accepted");

    if (accepted === 0) {
      list.innerHTML = "";
    }

    const item = document.createElement("li");
    item.className = "accepted-challenge-item";

    const text = document.createElement("span");
    text.textContent = challenge + " — En proceso";

    const completeButton = document.createElement("button");
    completeButton.type = "button";
    completeButton.className = "complete-challenge-btn";
    completeButton.textContent = "Marcar como completado";

    completeButton.addEventListener("click", () => {
      if (completeButton.disabled) return;

      completeButton.disabled = true;
      completeButton.textContent = "✓ Completado";
      text.textContent = challenge + " — ¡Completado!";

      completedChallenges++;

      document.getElementById("treeMsg").textContent =
        "¡Excelente! Has completado " + completedChallenges +
        " reto(s). Cada acción ayuda a tu comunidad.";
    });

    item.append(text, completeButton);
    list.appendChild(item);

    accepted++;

    document.getElementById("challengeCount").textContent =
      accepted;
  });
});

/* PREGUNTAS DE VALORES */

const valueQuestions = [
  {
    q: "Si ves que un compañero tiene dificultades con una actividad, ¿qué puedes hacer?",
    a: [
      "Ignorarlo y seguir con lo mío.",
      "Ofrecer ayuda y explicarle con respeto.",
      "Burlarme porque no sabe."
    ],
    correct: 1,
    why: "¡Correcto! La solidaridad y el respeto ayudan a crear un mejor ambiente."
  },
  {
    q: "Encuentras basura en el salón aunque tú no la tiraste. ¿Qué acción ayuda?",
    a: [
      "Dejarla ahí.",
      "Patearla debajo de una mesa.",
      "Recogerla si es seguro y cuidar el espacio."
    ],
    correct: 2,
    why: "¡Muy bien! La responsabilidad también es cuidar los espacios que compartimos."
  },
  {
    q: "Una persona te comparte una idea diferente a la tuya. ¿Qué haces?",
    a: [
      "Escucharla sin burlas.",
      "Interrumpirla.",
      "Decir que su opinión no importa."
    ],
    correct: 0,
    why: "¡Así es! Respetar también significa escuchar puntos de vista distintos."
  },
  {
    q: "Un compañero olvidó sus materiales. ¿Qué puedes hacer?",
    a: [
      "Reírte de él.",
      "Compartir si está en tus posibilidades.",
      "Ignorarlo."
    ],
    correct: 1,
    why: "¡Excelente! Compartir y apoyar fortalece la convivencia."
  },
  {
    q: "¿Cómo demuestras responsabilidad en tu escuela?",
    a: [
      "Cumpliendo mis actividades y cuidando los espacios.",
      "Dejando todo desordenado.",
      "Esperando que otros hagan mi trabajo."
    ],
    correct: 0,
    why: "¡Correcto! Ser responsable también significa cumplir nuestros compromisos."
  }
];

let questionIndex = 0;
let answeredQuestion = false;

function renderValueQuestion() {
  const q = valueQuestions[questionIndex];

  document.getElementById("valuesQuestion").textContent = q.q;

  const options = document.getElementById("valuesOptions");
  options.innerHTML = "";

  q.a.forEach((answer, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = answer;
    button.dataset.answer = index;

    button.addEventListener("click", () => {
      if (answeredQuestion) return;

      answeredQuestion = true;
      const correct = index === q.correct;

      button.classList.add(correct ? "correct" : "incorrect");

      if (!correct) {
        options.children[q.correct].classList.add("correct");
      }

      document.getElementById("valuesFeedback").textContent =
        correct
          ? q.why
          : "Puedes intentarlo de nuevo en otra vuelta. " + q.why;
    });

    options.appendChild(button);
  });

  answeredQuestion = false;
  document.getElementById("valuesFeedback").textContent = "";
}

document.getElementById("nextValuesQuestion").addEventListener("click", () => {
  questionIndex = (questionIndex + 1) % valueQuestions.length;
  renderValueQuestion();
});

renderValueQuestion();

/* ==================================================
   ÁRBOL 2: EMOCIONES
================================================== */

const emotions = {
  alegria: { name: "Alegría", emoji: "😊", color: "#f2c35e" },
  tristeza: { name: "Tristeza", emoji: "😢", color: "#78a9d5" },
  enojo: { name: "Enojo", emoji: "😠", color: "#df8580" },
  miedo: { name: "Miedo", emoji: "😟", color: "#a995c9" },
  calma: { name: "Calma", emoji: "🌿", color: "#8eb68b" },
  gratitud: { name: "Gratitud", emoji: "💗", color: "#d98da9" }
};

const emotionQuestions = {
  alegria: [
    "¿Qué ocurrió hoy que te hizo sentir alegría?",
    "¿Con quién te gustaría compartir este momento?",
    "¿Qué puedes hacer para transmitir esa alegría?"
  ],
  tristeza: [
    "¿Qué te ayudaría a sentirte acompañado?",
    "¿Hay alguien de confianza con quien puedas hablar?",
    "¿Qué actividad tranquila podría ayudarte hoy?"
  ],
  enojo: [
    "¿Qué situación te hizo sentir así?",
    "¿Cómo podrías expresar lo que sientes con respeto?",
    "¿Qué necesitas para recuperar la calma?"
  ],
  miedo: [
    "¿Qué situación te está causando preocupación?",
    "¿Hay alguien de confianza a quien puedas pedir apoyo?",
    "¿Qué te ayudaría a sentirte más seguro?"
  ],
  calma: [
    "¿Qué te ayuda a sentir tranquilidad?",
    "¿Qué momento del día disfrutas más?",
    "¿Cómo puedes conservar esa sensación de calma?"
  ],
  gratitud: [
    "¿Qué persona agradeces tener en tu vida?",
    "¿Qué pequeño detalle te hizo sentir agradecimiento?",
    "¿Cómo puedes demostrar tu gratitud?"
  ]
};

let selectedEmotion = "alegria";
let emotionRecords = [];
let emotionQuestionIndex = 0;
let reflectionIndex = 0;

function updateEmotionQuestion() {
  const questions = emotionQuestions[selectedEmotion];

  document.getElementById("reflectionQuestion").textContent =
    questions[emotionQuestionIndex % questions.length];
}

document.querySelectorAll(".emotion-option").forEach(button => {
  button.addEventListener("click", () => {
    selectedEmotion = button.dataset.emotion;

    document.querySelectorAll(".emotion-option").forEach(option => {
      option.classList.toggle("selected", option === button);
    });

    emotionQuestionIndex = 0;
    updateEmotionQuestion();

    document.getElementById("emotionFeedback").textContent =
      "Elegiste " + emotions[selectedEmotion].name +
      ". Puedes agregar una nota si quieres.";
  });
});

function renderEmotionHistory() {
  const history = document.getElementById("emotionHistory");
  history.innerHTML = "";

  if (emotionRecords.length === 0) {
    history.innerHTML =
      "<p>Todavía no tienes registros. Agrega tu primera hoja.</p>";
    return;
  }

  const list = document.createElement("div");
  list.className = "history-list";

  emotionRecords.forEach(record => {
    const item = document.createElement("article");
    item.className = "history-item";

    const emoji = document.createElement("span");
    const content = document.createElement("div");
    const title = document.createElement("b");
    const time = document.createElement("small");

    emoji.textContent = record.emoji;
    title.textContent = record.name;
    time.textContent = record.time;

    content.append(title, time);

    if (record.note) {
      const note = document.createElement("p");
      note.textContent = record.note;
      content.appendChild(note);
    }

    item.append(emoji, content);
    list.appendChild(item);
  });

  history.appendChild(list);
}

document.getElementById("addEmotion").addEventListener("click", () => {
  const emotion = emotions[selectedEmotion];
  const note = document.getElementById("emotionNote").value.trim();
  const tree = document.getElementById("emotionTree");

  const leaf = document.createElement("span");
  leaf.className = "emotion-leaf";
  leaf.style.background = emotion.color;
  leaf.style.left = (25 + Math.random() * 50) + "%";
  leaf.style.top = (25 + Math.random() * 42) + "%";
  leaf.title = emotion.name;

  tree.appendChild(leaf);

  emotionRecords.unshift({
    name: emotion.name,
    emoji: emotion.emoji,
    note,
    time: new Date().toLocaleString("es-MX", {
      dateStyle: "short",
      timeStyle: "short"
    })
  });

  document.getElementById("emotionTotal").textContent =
    emotionRecords.length;

  document.getElementById("emotionFeedback").textContent =
    "Tu hoja de " + emotion.name.toLowerCase() +
    " ya está en tu árbol. Gracias por escucharte.";

  document.getElementById("emotionNote").value = "";

  renderEmotionHistory();
});

/* REFLEXIONES */

const reflectionQuestions = [
  "¿Qué cosa pequeña te hizo sentir bien hoy?",
  "¿Qué te gustaría decirte con amabilidad en este momento?",
  "¿Qué persona o actividad te ayuda a sentir acompañamiento?",
  "¿Qué necesitas para continuar tu día con tranquilidad?"
];

updateEmotionQuestion();

document.getElementById("saveReflection").addEventListener("click", () => {
  const answer = document.getElementById("reflectionAnswer").value.trim();

  document.getElementById("reflectionFeedback").textContent =
    answer
      ? "Tu reflexión quedó escrita en este espacio. ¡Gracias por darte este momento!"
      : "Escribe una idea antes de guardarla.";

  if (answer) {
    document.getElementById("reflectionAnswer").value = "";

    emotionQuestionIndex++;
    updateEmotionQuestion();
  }
});

/* BORRAR EMOCIONES */

document.getElementById("clearEmotions").addEventListener("click", () => {
  if (!emotionRecords.length) {
    document.getElementById("emotionFeedback").textContent =
      "Todavía no hay registros que borrar.";
    return;
  }

  emotionRecords = [];

  document.querySelectorAll("#emotionTree .emotion-leaf").forEach(leaf => {
    leaf.remove();
  });

  document.getElementById("emotionTotal").textContent = "0";

  document.getElementById("emotionFeedback").textContent =
    "Tus registros de esta sesión se borraron.";

  renderEmotionHistory();
});

document.getElementById("completePause").addEventListener("click", () => {
  document.getElementById("pauseFeedback").textContent =
    "¡Bien hecho! Tomarte un momento para reconocer lo que necesitas también es cuidarte. 🌿";
});

/* ==================================================
   ÁRBOL 3: FIBRAS DE LUZ
   SECCIÓN ORIGINAL: CONSERVADA
================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById("af-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  const widget = document.getElementById("arbol-fibras-widget");
  const form = document.getElementById("af-form");
  const selectCat = document.getElementById("af-cat");
  const inputMsg = document.getElementById("af-msg");
  const inputUser = document.getElementById("af-user");
  const totalEl = document.getElementById("af-total");
  const popover = document.getElementById("af-popover");
  const popTag = document.getElementById("af-pop-tag");
  const popAuthor = document.getElementById("af-pop-author");
  const popText = document.getElementById("af-pop-text");
  const status = document.getElementById("af-status");
  const filterBtns = document.querySelectorAll(".af-chip");

  const styles = {
    gratitud: {
      label: "Gratitud",
      color: "#fbbf24",
      glow: "rgba(251,191,36,.55)"
    },
    empatia: {
      label: "Empatía",
      color: "#f472b6",
      glow: "rgba(244,114,182,.55)"
    },
    ecologia: {
      label: "Ecología",
      color: "#34d399",
      glow: "rgba(52,211,153,.55)"
    },
    apoyo: {
      label: "Apoyo",
      color: "#38bdf8",
      glow: "rgba(56,189,248,.55)"
    }
  };

  const initial = [
    {
      cat: "gratitud",
      msg: "Agradecí a mis compañeros por su apoyo.",
      user: "Mei",
      bx: -.24, by: -.52, hilo: 24, fase: .4
    },
    {
      cat: "apoyo",
      msg: "Ayudé a organizar apuntes para quien faltó.",
      user: "Grupo B",
      bx: .21, by: -.58, hilo: 30, fase: 1.7
    },
    {
      cat: "ecologia",
      msg: "Apagué las luces al terminar la clase.",
      user: "Equipo 5",
      bx: -.09, by: -.68, hilo: 20, fase: 2.5
    },
    {
      cat: "empatia",
      msg: "Escuché a alguien que necesitaba hablar.",
      user: "Anónimo",
      bx: .11, by: -.45, hilo: 28, fase: 3.1
    },
    {
      cat: "gratitud",
      msg: "Reconocí el esfuerzo de quienes limpiaron.",
      user: "Sofía",
      bx: -.17, by: -.40, hilo: 22, fase: 4.2
    }
  ];

  let nodes;

  try {
    nodes = JSON.parse(localStorage.getItem("arbol_fibras_v3")) ||
      initial.map(n => ({ ...n }));
  } catch {
    nodes = initial.map(n => ({ ...n }));
  }

  let filter = "todos";
  let time = 0;
  let pulse = 0;

  const stars = Array.from({ length: 55 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: .5 + Math.random() * 1.5,
    phase: Math.random() * 6
  }));

  function resize() {
    const rect = widget.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;

    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  new ResizeObserver(resize).observe(widget);
  resize();

  function anchor() {
    const angle = Math.PI + (Math.random() - .5) * Math.PI * 1.15;
    const r = .14 + Math.random() * .24;

    return {
      bx: Math.cos(angle) * r * 1.25,
      by: -.34 + Math.sin(angle) * r * .95,
      hilo: 18 + Math.random() * 18,
      fase: Math.random() * 6
    };
  }

  function drawTree(cx, gy, s) {
    const aura = ctx.createRadialGradient(
      cx, gy - 245 * s, 5,
      cx, gy - 245 * s, 220 * s
    );

    aura.addColorStop(0, "rgba(56,189,248,.2)");
    aura.addColorStop(.55, "rgba(251,191,36,.06)");
    aura.addColorStop(1, "rgba(3,5,12,0)");

    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(cx, gy - 245 * s, 220 * s, 0, Math.PI * 2);
    ctx.fill();

    for (let k = 1; k <= 3; k++) {
      ctx.beginPath();
      ctx.ellipse(cx, gy + 6 * s, 75 * k * s, 14 * k * s, 0, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(56,189,248,${.22 - k * .05})`;
      ctx.lineWidth = s;
      ctx.stroke();
    }

    for (let i = 0; i < 17; i++) {
      const ratio = i / 16 * 2 - 1;
      const wave = Math.sin(time * 1.2 + i * .7) * 4 * s;

      const rootX = cx + ratio * 185 * s;
      const rootY = gy + (12 + Math.abs(ratio) * 18) * s;
      const midX = cx - ratio * 11 * s + wave * .4;
      const topX = cx + ratio * 14 * s;

      const endX = cx + ratio * 215 * s + Math.sin(time + i) * 5 * s;
      const endY = gy - (250 + (1 - Math.abs(ratio)) * 115) * s;

      const grad = ctx.createLinearGradient(rootX, rootY, endX, endY);

      grad.addColorStop(0, "rgba(56,189,248,.1)");
      grad.addColorStop(.28, "#38bdf8");
      grad.addColorStop(.58, "#fde68a");
      grad.addColorStop(1, "rgba(52,211,153,.4)");

      ctx.beginPath();
      ctx.moveTo(rootX, rootY);

      ctx.bezierCurveTo(
        cx + ratio * 95 * s, gy - 4 * s,
        cx + ratio * 35 * s, gy + 4 * s,
        cx + ratio * 18 * s, gy - 10 * s
      );

      ctx.bezierCurveTo(
        midX, gy - 75 * s,
        cx + ratio * 16 * s, gy - 130 * s,
        topX, gy - 175 * s
      );

      ctx.quadraticCurveTo(
        cx + ratio * 110 * s,
        gy - 220 * s,
        endX,
        endY
      );

      ctx.strokeStyle = grad;
      ctx.lineWidth = (i % 3 === 0 ? 2.3 : 1.25) * s;
      ctx.shadowColor = "#38bdf8";
      ctx.shadowBlur = 9;
      ctx.stroke();
    }

    ctx.shadowBlur = 0;
  }

  function drawNode(node, w, h, cx, gy, s) {
    const style = styles[node.cat] || styles.gratitud;
    const visible = filter === "todos" || filter === node.cat;

    const ax = cx + node.bx * w;
    const ay = gy + node.by * h;

    const x = ax + Math.sin(time * 1.8 + node.fase) * 6 * s;
    const y = ay + node.hilo * s;

    node.x = x;
    node.y = y;
    node.visible = visible;

    ctx.save();
    ctx.globalAlpha = visible ? 1 : .1;

    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.quadraticCurveTo(ax + (x - ax) * .4, ay + (y - ay) * .5, x, y);
    ctx.strokeStyle = "#dbeafe88";
    ctx.lineWidth = s;
    ctx.stroke();

    const glow = ctx.createRadialGradient(x, y, 1, x, y, 19 * s);
    glow.addColorStop(0, style.glow);
    glow.addColorStop(1, "transparent");

    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y, 19 * s, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = style.color;
    ctx.shadowColor = style.color;
    ctx.shadowBlur = 15;

    ctx.beginPath();
    ctx.moveTo(x, y - 8 * s);
    ctx.bezierCurveTo(x + 8 * s, y - 3 * s, x + 7 * s, y + 7 * s, x, y + 8 * s);
    ctx.bezierCurveTo(x - 7 * s, y + 7 * s, x - 8 * s, y - 3 * s, x, y - 8 * s);
    ctx.fill();

    ctx.fillStyle = "#fff";
    ctx.shadowBlur = 0;
    ctx.beginPath();
    ctx.arc(x, y, 2 * s, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function animate() {
    time += .016;

    const w = canvas.clientWidth;
    const h = canvas.clientHeight;

    ctx.clearRect(0, 0, w, h);

    const cx = w * .5;
    const gy = h * .77;
    const s = Math.min(w / 760, h / 540);

    stars.forEach(star => {
      const x = star.x * w + Math.sin(time + star.phase) * 8;
      const y = ((star.y - time * .006) % 1 + 1) % 1 * h;

      ctx.fillStyle = "rgba(186,230,253,.55)";
      ctx.beginPath();
      ctx.arc(x, y, star.r, 0, Math.PI * 2);
      ctx.fill();
    });

    drawTree(cx, gy, s);
    nodes.forEach(node => drawNode(node, w, h, cx, gy, s));

    if (pulse > 0) {
      ctx.save();
      ctx.fillStyle = "#fde68a";
      ctx.shadowColor = "#38bdf8";
      ctx.shadowBlur = 25;
      ctx.beginPath();
      ctx.arc(cx, gy - 175 * s, 7 * s * (pulse / 35), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      pulse--;
    }

    requestAnimationFrame(animate);
  }

  function updateTotal() {
    totalEl.textContent = nodes.length;
  }

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      filter = btn.dataset.filtro;
      popover.hidden = true;
    });
  });

  form.addEventListener("submit", event => {
    event.preventDefault();

    const msg = inputMsg.value.trim();

    if (!msg) {
      status.textContent = "Escribe una acción antes de enviarla.";
      return;
    }

    const cat = selectCat.value;
    const user = inputUser.value.trim() || "Anónimo";

    const node = { cat, msg, user, ...anchor() };
    nodes.push(node);

    try {
      localStorage.setItem("arbol_fibras_v3", JSON.stringify(nodes));
    } catch {}

    pulse = 35;
    updateTotal();
    inputMsg.value = "";

    status.textContent =
      "¡Tu pulso de " + styles[cat].label.toLowerCase() +
      " ya encendió una nueva luz!";
  });

  function showNode(node) {
    if (!node || !node.visible) {
      popover.hidden = true;
      return;
    }

    const style = styles[node.cat] || styles.gratitud;

    popover.style.left = node.x + "px";
    popover.style.top = node.y + "px";
    popover.style.borderColor = style.color;

    popTag.textContent = style.label;
    popTag.style.color = style.color;
    popAuthor.textContent = "@" + node.user;
    popText.textContent = "“" + node.msg + "”";

    popover.hidden = false;
  }

  function findNode(event) {
    const rect = canvas.getBoundingClientRect();
    const mx = event.clientX - rect.left;
    const my = event.clientY - rect.top;

    return [...nodes].reverse().find(node =>
      node.visible && Math.hypot(mx - node.x, my - node.y) < 22
    );
  }

  canvas.addEventListener("pointermove", event => {
    const node = findNode(event);
    showNode(node);
    canvas.style.cursor = node ? "pointer" : "crosshair";
  });

  canvas.addEventListener("pointerdown", event => {
    const node = findNode(event);
    if (node) showNode(node);
  });

  canvas.addEventListener("pointerleave", () => {
    popover.hidden = true;
  });

  updateTotal();
  animate();

  /* PREGUNTAS DEL ÁRBOL DE FIBRAS */

  const questions = [
    {
      q: "Una compañera está pasando un día difícil. ¿Qué acción demuestra empatía?",
      a: [
        "Decirle que no exagere.",
        "Escucharla con respeto y preguntarle si necesita apoyo.",
        "Ignorarla."
      ],
      c: 1,
      why: "¡Correcto! Escuchar con respeto es una forma de demostrar empatía."
    },
    {
      q: "¿Cuál de estas acciones ayuda al medio ambiente?",
      a: [
        "Dejar las luces encendidas sin necesitarlas.",
        "Tirar basura en el patio.",
        "Separar residuos y cuidar el agua."
      ],
      c: 2,
      why: "¡Muy bien! Pequeñas acciones ayudan a cuidar nuestro entorno."
    },
    {
      q: "¿Cómo puedes expresar gratitud?",
      a: [
        "Reconocer y agradecer la ayuda de alguien.",
        "Pensar que todos están obligados a ayudarte.",
        "No tomar en cuenta a los demás."
      ],
      c: 0,
      why: "¡Así es! Agradecer reconoce el tiempo y esfuerzo de otras personas."
    }
  ];

  let qIndex = 0;
  let answered = false;

  function renderQuestion() {
    const q = questions[qIndex];

    document.getElementById("af-question").textContent = q.q;

    const holder = document.getElementById("af-answers");
    holder.innerHTML = "";
    answered = false;

    q.a.forEach((answer, index) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = answer;

      b.addEventListener("click", () => {
        if (answered) return;

        answered = true;
        const correct = index === q.c;

        b.classList.add(correct ? "right" : "wrong");

        if (!correct) {
          holder.children[q.c].classList.add("right");
        }

        document.getElementById("af-quiz-feedback").textContent =
          correct
            ? q.why
            : "No pasa nada, aprendemos al intentarlo. " + q.why;
      });

      holder.appendChild(b);
    });

    document.getElementById("af-quiz-feedback").textContent = "";
  }

  document.getElementById("af-next-question").addEventListener("click", () => {
    qIndex = (qIndex + 1) % questions.length;
    renderQuestion();
  });

  renderQuestion();

  const checks = [...document.querySelectorAll("#af-challenges input")];

  function updateChallenges() {
    const done = checks.filter(c => c.checked).length;

    document.getElementById("af-challenge-progress").textContent =
      "Retos completados: " + done + " de " + checks.length +
      (done === checks.length ? " · ¡Todos los retos cumplidos! ✨" : "");
  }

  checks.forEach(check => {
    check.addEventListener("change", updateChallenges);
  });
});

/* ==================================================
   ÁRBOL 4: ÁRBOL DIGITAL ITACE
================================================== */

let aportaciones = JSON.parse(
  localStorage.getItem("digital_aportacionesITACE")
) || [];

let hojas = JSON.parse(
  localStorage.getItem("digital_hojasITACE")
) || 0;

function guardarDatos() {
  localStorage.setItem(
    "digital_aportacionesITACE",
    JSON.stringify(aportaciones)
  );

  localStorage.setItem(
    "digital_hojasITACE",
    JSON.stringify(hojas)
  );
}

function crearHoja() {
  const copa = document.getElementById("digital-copas");

  const hoja = document.createElement("div");
  hoja.className = "hoja";

  hoja.style.left = Math.random() * 280 + "px";
  hoja.style.top = Math.random() * 230 + "px";

  hoja.style.background = [
    "#65c947",
    "#a5e65b",
    "#23843d",
    "#b9e96a"
  ][Math.floor(Math.random() * 4)];

  copa.appendChild(hoja);
}

function actualizarArbol() {
  const copa = document.getElementById("digital-copas");
  copa.innerHTML = "";

  hojas = aportaciones.filter(a => a.estado === "aprobada").length;

  for (let i = 0; i < hojas; i++) {
    crearHoja();
  }

  document.getElementById("digital-contadorHojas").textContent =
    hojas + (hojas === 1
      ? " hoja en nuestro árbol"
      : " hojas en nuestro árbol");

  guardarDatos();
}

document.getElementById("digital-formulario").addEventListener("submit", function(e) {
  e.preventDefault();

  const nueva = {
    id: Date.now(),
    nombre: document.getElementById("digital-nombre").value.trim(),
    grupo: document.getElementById("digital-grupo").value.trim(),
    categoria: document.getElementById("digital-categoria").value,
    accion: document.getElementById("digital-accion").value.trim(),
    estado: "pendiente"
  };

  aportaciones.push(nueva);
  guardarDatos();
  this.reset();

  document.getElementById("digital-mensaje").textContent =
    "¡Tu aportación fue enviada! 🌱 Espera su aprobación.";

  actualizarTodo();
});

function mostrarAportaciones() {
  const lista = document.getElementById("digital-listaAportaciones");
  lista.innerHTML = "";

  const pendientes = aportaciones.filter(a => a.estado === "pendiente");

  if (pendientes.length === 0) {
    lista.textContent = "No hay aportaciones pendientes.";
    return;
  }

  pendientes.forEach(a => {
    const tarjeta = document.createElement("div");
    tarjeta.className = "aportacion";

    const titulo = document.createElement("h3");
    titulo.textContent = a.nombre + " - " + a.grupo;

    const categoria = document.createElement("p");
    categoria.textContent = "Categoría: " + a.categoria;

    const descripcion = document.createElement("p");
    descripcion.textContent = "Acción: " + a.accion;

    const aprobar = document.createElement("button");
    aprobar.textContent = "Aprobar 🌱";
    aprobar.onclick = () => cambiarEstado(a.id, "aprobada");

    const rechazar = document.createElement("button");
    rechazar.textContent = "Rechazar";
    rechazar.className = "rechazar";
    rechazar.onclick = () => cambiarEstado(a.id, "rechazada");

    tarjeta.append(titulo, categoria, descripcion, aprobar, rechazar);
    lista.appendChild(tarjeta);
  });
}

function cambiarEstado(id, estado) {
  const aportacion = aportaciones.find(a => a.id === id);

  if (aportacion) {
    aportacion.estado = estado;
    guardarDatos();
    actualizarTodo();
  }
}

function actualizarEstadisticas() {
  const aprobadas = aportaciones.filter(a => a.estado === "aprobada");
  const pendientes = aportaciones.filter(a => a.estado === "pendiente");

  const participantes = new Set(
    aprobadas.map(a => a.nombre.toLowerCase().trim())
  );

  document.getElementById("digital-total").textContent = aprobadas.length;
  document.getElementById("digital-pendientes").textContent = pendientes.length;
  document.getElementById("digital-estudiantes").textContent = participantes.size;

  let reconocimiento = "¡Participa y consigue tu primer reconocimiento!";

  if (aprobadas.length >= 5) {
    reconocimiento = "🏆 ¡Árbol en crecimiento! Ya tenemos 5 acciones positivas.";
  }

  if (aprobadas.length >= 15) {
    reconocimiento = "🥇 ¡Comunidad ejemplar! Ya tenemos 15 acciones positivas.";
  }

  if (aprobadas.length >= 30) {
    reconocimiento = "🌳 ¡Gran comunidad ITACE! Hemos conseguido 30 acciones.";
  }

  document.getElementById("digital-reconocimiento").textContent = reconocimiento;
}

/* RETOS INTERACTIVOS DEL ÁRBOL DIGITAL */

const digitalRetos = [
  "Agradece a alguien por algo que hizo por ti.",
  "Ayuda a un compañero con una actividad.",
  "Recoge residuos y cuida tu escuela.",
  "Trata a todos con respeto y amabilidad.",
  "Cumple una actividad o compromiso pendiente."
];

const retosContainer = document.querySelector(".retos-container");

const digitalProgress = document.createElement("div");
digitalProgress.className = "digital-progress";
digitalProgress.innerHTML = `
  <h3>Mi progreso de retos</h3>
  <p id="digital-retos-contador">0 de 5 retos completados</p>
  <div class="digital-progress-bar">
    <div id="digital-progress-fill"></div>
  </div>
`;

retosContainer.after(digitalProgress);

let retosCompletados = [];

try {
  retosCompletados = JSON.parse(
    localStorage.getItem("digital_retosCompletados")
  ) || [];
} catch {
  retosCompletados = [];
}

function guardarRetosDigitales() {
  localStorage.setItem(
    "digital_retosCompletados",
    JSON.stringify(retosCompletados)
  );
}

function mostrarRetosDigitales() {
  document.querySelectorAll(".reto").forEach((card, index) => {
    const reto = digitalRetos[index];
    if (!reto) return;

    let button = card.querySelector(".digital-reto-btn");

    if (!button) {
      button = document.createElement("button");
      button.type = "button";
      button.className = "digital-reto-btn";
      card.appendChild(button);
    }

    const completed = retosCompletados.includes(index);

    button.textContent = completed
      ? "✓ Reto completado"
      : "Aceptar reto";

    button.disabled = completed;

    button.onclick = () => {
      if (retosCompletados.includes(index)) return;

      retosCompletados.push(index);
      guardarRetosDigitales();
      mostrarRetosDigitales();

      document.getElementById("digital-mensaje").textContent =
        "¡Muy bien! Has completado un reto comunitario. 🌱";
    };
  });

  const total = retosCompletados.length;
  const percentage = (total / digitalRetos.length) * 100;

  document.getElementById("digital-retos-contador").textContent =
    total + " de " + digitalRetos.length + " retos completados";

  document.getElementById("digital-progress-fill").style.width =
    percentage + "%";

  if (total === digitalRetos.length) {
    document.getElementById("digital-reconocimiento").textContent =
      "🏆 ¡Estudiante comprometido! Has completado todos los retos.";
  }
}

function actualizarTodo() {
  actualizarArbol();
  mostrarAportaciones();
  actualizarEstadisticas();
  mostrarRetosDigitales();
}

actualizarTodo();
