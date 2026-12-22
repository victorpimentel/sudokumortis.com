// Match the eight-character SeedCode in NoirDomain. No puzzle data leaves this page.
function readCaseCode(url) {
  const raw = url.searchParams.get("code");
  if (url.hash || url.searchParams.size !== 1 || !raw || !/^[a-zA-Z0-9]{8}$/.test(raw)) return null;
  const code = raw.toUpperCase();
  // 32 theme slots, 5 sizes per theme. Seed zero and unassigned slots aren't playable.
  const packed = (parseInt(code, 36) + 36 ** 8 - 918273645123) % (36 ** 8);
  if (packed < 160 || packed % 160 >= 20 * 5) return null;
  return code;
}

const code = readCaseCode(new URL(location.href));
const statusLine = document.querySelector('[role="status"]');
const language = document.querySelector(".language");
const preferred = navigator.languages.find(tag => /^(es|en)(-|$)/i.test(tag));
let spanish = /^es/i.test(preferred || navigator.language);

function localize() {
  document.documentElement.lang = spanish ? "es" : "en";
  document.querySelectorAll("[data-es]").forEach(element => {
    element.dataset.en ??= element.textContent;
    element.textContent = spanish ? element.dataset.es : element.dataset.en;
  });
  document.querySelectorAll("[data-es-path]").forEach(link => {
    link.dataset.enPath ??= link.getAttribute("href");
    link.href = spanish ? link.dataset.esPath : link.dataset.enPath;
  });
  document.title = "Sudoku Mortis · " + document.querySelector("h1").textContent;
  language.textContent = spanish ? "English" : "Español";
  language.lang = spanish ? "en" : "es";
  statusLine.textContent = "";
}

localize();
language.addEventListener("click", () => {
  spanish = !spanish;
  localize();
});

if (code) {
  document.querySelector("code").textContent = code;
  document.querySelector("#invitation").hidden = false;
  document.querySelector(".copy").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(code);
      statusLine.textContent = spanish ? "Código copiado." : "Code copied.";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(document.querySelector("code"));
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      statusLine.textContent = spanish ? "Selecciona Copiar en el menú." : "Choose Copy from the menu.";
    }
  });
} else {
  document.querySelector("#invalid").hidden = false;
}
