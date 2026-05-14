// =============================================================================
// Peg 80 contributions form — client-side
// =============================================================================

const GROUP = window.location.pathname.replace(/^\//, "").replace(/\/$/, "");
const STORAGE_KEY = `peg80_form_${GROUP}_v1`;

let config = null;
let state = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
state.answers = state.answers || {};
let photos = [];     // Array<File> — photos (not persisted across reloads)

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

async function loadConfig() {
  try {
    const res = await fetch(`/api/config/${GROUP}`);
    if (!res.ok) throw new Error("group not found");
    config = await res.json();
    renderForm();
  } catch (e) {
    document.getElementById("form-container").innerHTML = `
      <div class="error">
        This link isn't valid. Check that you're using the link Tony sent you.
      </div>`;
  }
}

function renderForm() {
  const nameSel = document.getElementById("name-select");
  nameSel.innerHTML =
    '<option value="">Choose your name…</option>' +
    config.names.map(n => `<option value="${n}" ${state.name === n ? "selected" : ""}>${n}</option>`).join("") +
    '<option value="__other__">Someone else…</option>';

  nameSel.addEventListener("change", (e) => {
    if (e.target.value === "__other__") {
      const custom = prompt("Your name?");
      if (custom) {
        state.name = custom.trim();
        save();
        const opt = document.createElement("option");
        opt.value = custom;
        opt.textContent = custom;
        opt.selected = true;
        nameSel.appendChild(opt);
        updateGreeting();
      } else {
        e.target.value = state.name || "";
      }
    } else {
      state.name = e.target.value;
      save();
      updateGreeting();
    }
  });

  updateGreeting();

  // Render questions
  const qContainer = document.getElementById("questions");
  qContainer.innerHTML = config.questions.map((q, i) => `
    <label>
      <span class="num">${i + 1}</span>${q.prompt}
      ${q.hint ? `<span class="hint">${q.hint}</span>` : ""}
    </label>
    <textarea
      data-qid="${q.id}"
      data-max="${q.maxWords || 250}"
    >${escapeHtml(state.answers[q.id] || "")}</textarea>
    <div class="word-count" data-for="${q.id}"></div>
  `).join("");

  // Bind textareas
  qContainer.querySelectorAll("textarea").forEach(ta => {
    updateWordCount(ta);
    ta.addEventListener("input", () => {
      state.answers[ta.dataset.qid] = ta.value;
      save();
      updateWordCount(ta);
    });
  });

  // Photo input
  document.getElementById("photo-input").addEventListener("change", (e) => {
    const newFiles = Array.from(e.target.files || []);
    photos = [...photos, ...newFiles].slice(0, 6);
    e.target.value = "";
    renderPhotoList();
  });

  // Submit
  document.getElementById("submit-btn").addEventListener("click", submit);
}

function updateGreeting() {
  const greetingEl = document.getElementById("greeting");
  if (!config.greeting || config.greeting.trim() === "") {
    greetingEl.style.display = "none";
    return;
  }
  greetingEl.style.display = "";
  const name = state.name || "there";
  greetingEl.innerHTML = config.greeting.replace(/\{name\}/g, `<strong>${escapeHtml(name)}</strong>`);
}

function escapeHtml(s) {
  if (s == null) return "";
  return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

function updateWordCount(ta) {
  const max = parseInt(ta.dataset.max || "250", 10);
  const words = ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0;
  const display = document.querySelector(`[data-for="${ta.dataset.qid}"]`);
  if (!display) return;
  display.textContent = `${words} / ${max} words`;
  display.classList.toggle("over", words > max);
}

// ===== Photos =====
function renderPhotoList() {
  const wrap = document.getElementById("photo-list");
  wrap.innerHTML = "";
  photos.forEach((file, idx) => {
    const url = URL.createObjectURL(file);
    const thumb = document.createElement("div");
    thumb.className = "thumb";
    thumb.innerHTML = `<img src="${url}"><button class="remove" type="button" data-idx="${idx}">×</button>`;
    wrap.appendChild(thumb);
  });
  wrap.querySelectorAll(".remove").forEach(btn => {
    btn.addEventListener("click", () => {
      photos.splice(parseInt(btn.dataset.idx, 10), 1);
      renderPhotoList();
    });
  });
}

// ===== Submit =====
async function submit() {
  const errBox = document.getElementById("error-box");
  errBox.innerHTML = "";

  if (!state.name) {
    errBox.innerHTML = '<div class="error">Please choose or enter your name at the top.</div>';
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  // Need at least one answer
  const anyAnswer = Object.values(state.answers).some(a => a && a.trim().length > 0);
  if (!anyAnswer) {
    errBox.innerHTML = '<div class="error">Please answer at least one question before sending.</div>';
    return;
  }

  const btn = document.getElementById("submit-btn");
  btn.disabled = true;
  btn.textContent = "Sending…";

  const fd = new FormData();
  fd.append("group", GROUP);
  fd.append("name", state.name);
  fd.append("answers", JSON.stringify(state.answers));

  photos.forEach((file, i) => {
    fd.append(`photo_${i}`, file, file.name);
  });

  try {
    const res = await fetch("/api/submit", { method: "POST", body: fd });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      throw new Error(data.error || "submission failed");
    }
    localStorage.removeItem(STORAGE_KEY);
    document.getElementById("form-container").style.display = "none";
    document.getElementById("thanks").style.display = "block";
    window.scrollTo({ top: 0, behavior: "smooth" });
  } catch (e) {
    btn.disabled = false;
    btn.textContent = "Send to Tony";
    errBox.innerHTML = `<div class="error">Something went wrong: ${escapeHtml(e.message)}. Try again, or message Tony directly.</div>`;
  }
}

loadConfig();
