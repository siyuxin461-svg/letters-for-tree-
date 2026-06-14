const pencilButton = document.getElementById("pencilButton");
const noteModal = document.getElementById("noteModal");
const modalBackdrop = document.getElementById("modalBackdrop");
const cancelNoteBtn = document.getElementById("cancelNoteBtn");
const sendNoteBtn = document.getElementById("sendNoteBtn");
const noteInput = document.getElementById("noteInput");
const deskArea = document.getElementById("deskArea");
const refreshButton = document.getElementById("refreshButton");

let topZIndex = 20;

const noteGroups = [
  [
    {
      text: ["树挡不住所有雨，", "却好像能挡住一点", "慌张。"],
      count: "12 人同感",
    },
    {
      text: ["那枝花被放在树根", "旁的时候，", "像一封没有写完的信。"],
      count: "8 人同感",
    },
    {
      text: ["我也在树下躲过", "雨，", "那时候真的觉得世界", "安静了一点。"],
      count: "21 人同感",
    },
    {
      text: ["它没有说话，", "但好像一直在。"],
      count: "15 人同感",
    },
    {
      text: ["下次经过一棵树，", "我应该会多看它一眼。"],
      count: "6 人同感",
    },
  ],
  [
    {
      text: ["有时候一棵树", "比一句安慰", "更让人安心。"],
      count: "18 人同感",
    },
    {
      text: ["雨落在叶子上的声音，", "真的像一封", "慢慢拆开的信。"],
      count: "9 人同感",
    },
    {
      text: ["我想起学校门口", "那棵香樟，", "它也陪我等过人。"],
      count: "24 人同感",
    },
    {
      text: ["原来陌生人也会", "因为同一场雨", "变得很近。"],
      count: "11 人同感",
    },
    {
      text: ["如果那棵树还在，", "我也想去看看它。"],
      count: "7 人同感",
    },
  ],
  [
    {
      text: ["树下好像总能", "暂时收留一些", "说不出口的事。"],
      count: "16 人同感",
    },
    {
      text: ["我喜欢那个女生", "把花留给树的瞬间。"],
      count: "13 人同感",
    },
    {
      text: ["它像一个安静的邮筒，", "收下了很多人的下午。"],
      count: "20 人同感",
    },
    {
      text: ["我也有一棵", "每天都会路过的树。"],
      count: "17 人同感",
    },
    {
      text: ["以后下雨的时候，", "我会想起这封信。"],
      count: "10 人同感",
    },
  ],
];

const layoutPresets = [
  [
    { left: 90, top: 88, rotate: -8 },
    { left: 520, top: 62, rotate: 5 },
    { left: 880, top: 138, rotate: 0 },
    { left: 275, top: 440, rotate: 3 },
    { left: 700, top: 520, rotate: -6 },
  ],
  [
    { left: 135, top: 138, rotate: 6 },
    { left: 445, top: 102, rotate: -3 },
    { left: 810, top: 96, rotate: 7 },
    { left: 260, top: 492, rotate: -7 },
    { left: 650, top: 445, rotate: 4 },
  ],
  [
    { left: 100, top: 95, rotate: -4 },
    { left: 385, top: 148, rotate: 8 },
    { left: 780, top: 120, rotate: -2 },
    { left: 205, top: 430, rotate: 5 },
    { left: 615, top: 500, rotate: -8 },
  ],
];

function openNoteModal() {
  noteModal.classList.add("is-open");
  noteModal.setAttribute("aria-hidden", "false");

  setTimeout(() => {
    noteInput.focus();
  }, 260);
}

function closeNoteModal() {
  noteModal.classList.remove("is-open");
  noteModal.setAttribute("aria-hidden", "true");
  noteInput.value = "";
}

function escapeHTML(str) {
  return str.replace(/[&<>"']/g, (char) => {
    const map = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    };

    return map[char];
  });
}

function createNoteElement(noteData, position, options = {}) {
  const note = document.createElement("article");
  note.className = "note";

  if (options.falling) {
    note.classList.add("is-falling");
  }

  if (options.refreshing) {
    note.classList.add("is-refreshing");
  }

  note.style.left = `${position.left}px`;
  note.style.top = `${position.top}px`;
  note.style.setProperty("--r", `${position.rotate}deg`);
  note.style.zIndex = String(++topZIndex);

  const lines = noteData.text.slice(0, 4);

  note.innerHTML = `
    ${lines.map((line) => `<p>${escapeHTML(line)}</p>`).join("")}
    <span>${escapeHTML(noteData.count)}</span>
  `;

  enableDrag(note);
  bringToFront(note);

  deskArea.appendChild(note);

  if (options.falling) {
    setTimeout(() => {
      note.classList.remove("is-falling");
    }, 1000);
  }

  if (options.refreshing) {
    setTimeout(() => {
      note.classList.remove("is-refreshing");
    }, 600);
  }

  return note;
}

function bringToFront(note) {
  note.addEventListener("pointerdown", () => {
    note.style.zIndex = String(++topZIndex);
  });
}

function enableDrag(note) {
  let isDragging = false;
  let startX = 0;
  let startY = 0;
  let noteStartLeft = 0;
  let noteStartTop = 0;

  note.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;

    isDragging = true;
    note.classList.add("is-dragging");
    note.style.zIndex = String(++topZIndex);

    startX = event.clientX;
    startY = event.clientY;
    noteStartLeft = note.offsetLeft;
    noteStartTop = note.offsetTop;

    note.setPointerCapture(event.pointerId);
  });

  note.addEventListener("pointermove", (event) => {
    if (!isDragging) return;

    const dx = event.clientX - startX;
    const dy = event.clientY - startY;

    note.style.left = `${noteStartLeft + dx}px`;
    note.style.top = `${noteStartTop + dy}px`;
  });

  note.addEventListener("pointerup", (event) => {
    isDragging = false;
    note.classList.remove("is-dragging");

    try {
      note.releasePointerCapture(event.pointerId);
    } catch (error) {}
  });

  note.addEventListener("pointercancel", () => {
    isDragging = false;
    note.classList.remove("is-dragging");
  });
}

function clearNotes() {
  const notes = deskArea.querySelectorAll(".note");
  notes.forEach((note) => note.remove());
}

function renderNotes(groupIndex = 0) {
  clearNotes();

  const group = noteGroups[groupIndex % noteGroups.length];
  const layout = layoutPresets[groupIndex % layoutPresets.length];

  group.forEach((noteData, index) => {
    createNoteElement(noteData, layout[index], {
      refreshing: true,
    });
  });
}

function refreshNotes() {
  const randomGroupIndex = Math.floor(Math.random() * noteGroups.length);
  renderNotes(randomGroupIndex);
}

function sendNote() {
  const text = noteInput.value.trim();

  if (!text) {
    noteInput.focus();
    return;
  }

  const lines = text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .slice(0, 4);

  const noteData = {
    text: lines,
    count: "刚刚留下 · 1 人同感",
  };

  const position = {
    left: Math.random() * 520 + 360,
    top: Math.random() * 280 + 210,
    rotate: Math.random() * 18 - 9,
  };

  createNoteElement(noteData, position, {
    falling: true,
  });

  closeNoteModal();
}

/* 事件绑定 */
if (pencilButton) {
  pencilButton.addEventListener("click", openNoteModal);
}

if (modalBackdrop) {
  modalBackdrop.addEventListener("click", closeNoteModal);
}

if (cancelNoteBtn) {
  cancelNoteBtn.addEventListener("click", closeNoteModal);
}

if (sendNoteBtn) {
  sendNoteBtn.addEventListener("click", sendNote);
}

if (refreshButton) {
  refreshButton.addEventListener("click", refreshNotes);
}

if (noteInput) {
  noteInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
      sendNote();
    }

    if (event.key === "Escape") {
      closeNoteModal();
    }
  });
}

/* 初始渲染 */
renderNotes(0);