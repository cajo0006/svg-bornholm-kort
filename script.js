// Tekster til dine steder (du kan ændre dem frit)
const places = {
  Hammershus: {
    title: "Hammershus",
    text: "Ruinen Hammershus er Nordeuropas største borgruin – dramatisk klippekyst og vild natur.",
    img: "",
  },
  Dudodde: {
    title: "Duedodde",
    text: "Duedodde er kendt for sit lyse, fine sand og rolig strandstemning.",
    img: "",
  },
  Svaneke: {
    title: "Svaneke",
    text: "Svaneke er en charmerende by med farverige huse, små butikker og havnestemning.",
    img: "",
  },
  Gudhjem: {
    title: "Gudhjem",
    text: "Gudhjem ligger smukt i klipperne – kendt for røgeri, små gader og udsigt over havet.",
    img: "",
  },
  Rønne: {
    title: "Rønne",
    text: "Rønne er Bornholms hovedby med færgehavn, hyggelige gader og et godt udgangspunkt for øen.",
    img: "",
  },
};

const titleEl = document.querySelector("#title");
const textEl = document.querySelector("#text");
const imgEl = document.querySelector("#img");

const activeClass = "is-active";
let activeEl = null;

// (løser ø/æ/å)
const esc = (str) => (window.CSS && CSS.escape ? CSS.escape(str) : str);

Object.keys(places).forEach((id) => {
  const el = document.querySelector(`#${esc(id)}`);
  if (!el) {
    console.warn("Kunne ikke finde element med id:", id);
    return;
  }

  el.addEventListener("click", () => {
    const p = places[id];

    // Opdater infoboks
    titleEl.textContent = p.title;
    textEl.textContent = p.text;

    if (p.img) {
      imgEl.src = p.img;
      imgEl.style.display = "block";
      imgEl.alt = p.title;
    } else {
      imgEl.style.display = "none";
      imgEl.removeAttribute("src");
      imgEl.alt = "";
    }

    // Vis valgt markering
    if (activeEl) activeEl.classList.remove(activeClass);
    el.classList.add(activeClass);
    activeEl = el;
  });
});
