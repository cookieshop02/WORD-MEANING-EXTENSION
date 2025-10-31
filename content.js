document.addEventListener("click", async (e) => {
    const word = window.getSelection().toString().trim();
    if (!word) return;

    const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
    const data = await res.json();
    const meaning = data[0]?.meanings[0]?.definitions[0]?.definition || "No definition found";

    const box = document.createElement("div");
    box.textContent = meaning;
    box.style.position = "absolute";
    box.style.top = `${e.pageY}px`;
    box.style.left = `${e.pageX}px`;
    box.style.background = "#ed9f9fff";
    box.style.border = "1px solid #0c0c0cff";
    box.style.padding = "6px";
    box.style.zIndex = 9999;
    document.body.appendChild(box);

    setTimeout(() => box.remove(), 5000);
});


