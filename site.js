"use strict";

for (const directory of document.querySelectorAll("[data-directory]")) {
  const filter = directory.querySelector(".filter");
  if (!filter) continue;

  const input = filter.querySelector("input");
  const status = filter.querySelector("[data-status]");
  const entries = Array.from(directory.querySelectorAll(".person"));

  function updateMatches() {
    const words = input.value.trim().toLocaleLowerCase().split(/\s+/);
    let count = 0;
    for (const entry of entries) {
      const text = entry.textContent.toLocaleLowerCase();
      entry.hidden = !words.every(word => text.includes(word));
      if (!entry.hidden) count++;
    }
    status.textContent = count === 0 ? "No matching chairpersons." :
      count === 1 ? "1 matching chairperson." : `${count} matching chairpersons.`;
  }

  filter.hidden = false;
  input.addEventListener("input", updateMatches);
  updateMatches();
}

const preview = document.querySelector("#preview");
if (preview && typeof preview.showModal === "function") {
  const image = preview.querySelector("img");
  const closeButton = preview.querySelector("button");
  let opener;

  for (const link of document.querySelectorAll("[data-preview]")) {
    link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      image.src = link.href;
      preview.showModal();
    });
  }

  closeButton.addEventListener("click", () => preview.close());
  preview.addEventListener("close", () => opener?.focus());
}
