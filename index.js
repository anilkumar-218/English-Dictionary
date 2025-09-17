const inputEl = document.getElementById("input");
const titleEl = document.getElementById("title");
const meaningEl = document.getElementById("meaning");
const audioEl = document.getElementById("audio");
const infoTextEl = document.getElementById("info-text");
const meaningContainerEl = document.getElementById("meaning-container");

async function fetchAPI(word) {
  infoTextEl.textContent = `Searching "${word}"`;
  infoTextEl.style.display = "block";
  meaningContainerEl.style.display = "none";

  try {
    const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
    const result = await res.json();

    infoTextEl.style.display = "none";
    meaningContainerEl.style.display = "block";

    if (result.title) {
      titleEl.textContent = word;
      meaningEl.textContent = "N/A";
      audioEl.style.display = "none";
    } else {
      const { word: w, meanings, phonetics } = result[0];
      titleEl.textContent = w;
      meaningEl.textContent = meanings[0].definitions[0].definition;
      audioEl.src = phonetics[0]?.audio || "";
      audioEl.style.display = audioEl.src ? "inline-flex" : "none";
    }
  } catch {
    infoTextEl.textContent = "Error, try again later.";
  }
}

inputEl.addEventListener("keyup", e => {
  if (e.key === "Enter" && e.target.value) fetchAPI(e.target.value);
});
