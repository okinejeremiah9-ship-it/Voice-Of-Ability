// Mobile menu
const menuButton = document.querySelector(".menu-button");
menuButton.addEventListener("click", () => {
  const open = document.getElementById("menu").classList.toggle("open");
  menuButton.setAttribute("aria-expanded", open);
});

// Search on the Sources page
const refSearch = document.getElementById("search-refs");
if (refSearch) {
  refSearch.addEventListener("input", () => {
    const words = refSearch.value.toLowerCase();
    document.querySelectorAll("#refs li").forEach((item) => {
      item.hidden = !item.textContent.toLowerCase().includes(words);
    });
  });
}

// "Larger text" button. The choice is remembered where the browser allows it.
const sizeButton = document.querySelector(".text-size");
function setLargeText(on) {
  document.documentElement.classList.toggle("large-text", on);
  sizeButton.setAttribute("aria-pressed", on);
}
try { setLargeText(localStorage.getItem("largeText") === "yes"); } catch (e) {}
sizeButton.addEventListener("click", () => {
  const on = !document.documentElement.classList.contains("large-text");
  setLargeText(on);
  try { localStorage.setItem("largeText", on ? "yes" : "no"); } catch (e) {}
});
