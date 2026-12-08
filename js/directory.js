// Builds the donor directory from js/donors.js. You normally do not need to edit this file.
const form = document.getElementById("filters");
const list = document.getElementById("donor-list");
const field = (id) => document.getElementById(id);

// Makes text safe to place inside HTML
const safe = (text) => String(text || "Not publicly specified")
  .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function addOptions(id, values) {
  values.forEach((value) => field(id).add(new Option(value, value)));
}
addOptions("filter-category", categories);
addOptions("filter-coverage", [...new Set(donors.map((d) => d.coverage).filter(Boolean))].sort());
addOptions("filter-type", [...new Set(donors.map((d) => d.fundingType).filter(Boolean))].sort());

const labels = {
  sectors: "Sectors", coverage: "Geographic area", eligibility: "Ghanaian organisations eligible?",
  supports: "Organisations supported", fundingType: "Funding type", grantSize: "Grant size",
  requirements: "Application requirements", deadline: "Deadline or cycle", contact: "Contact",
  source: "Source", verified: "Last verified"
};

function link(url, text) {
  return /^https?:\/\//.test(url) ? `<a class="btn" href="${safe(url)}" target="_blank" rel="noopener">${text}</a>` : "";
}

function card(d) {
  const rows = Object.keys(labels).map((key) => `<dt>${labels[key]}</dt><dd>${safe(d[key])}</dd>`).join("");
  return `<article class="card">
    <span class="tag">${safe(d.category)}</span>
    <h3>${safe(d.name)}</h3>
    <p>${safe(d.profile)}</p>
    <p><strong>Priorities:</strong> ${safe(d.priorities)}</p>
    <details><summary>More details</summary><dl>${rows}</dl></details>
    <p class="buttons">${link(d.website, "Visit Website")} ${link(d.portal, "Funding Information")}</p>
  </article>`;
}

function show() {
  const name = field("search-name").value.trim().toLowerCase();
  const priority = field("search-priority").value.trim().toLowerCase();
  const category = field("filter-category").value;
  const coverage = field("filter-coverage").value;
  const type = field("filter-type").value;
  const direction = field("sort").value === "az" ? 1 : -1;

  const found = donors
    .filter((d) => d.name.toLowerCase().includes(name)
      && d.priorities.toLowerCase().includes(priority)
      && (!category || d.category === category)
      && (!coverage || d.coverage === coverage)
      && (!type || d.fundingType === type))
    .sort((a, b) => a.name.localeCompare(b.name) * direction);

  field("count").textContent = `${found.length} of ${donors.length} donors shown`;
  list.innerHTML = categories.map((c) => {
    const group = found.filter((d) => d.category === c);
    return group.length ? `<h2>${safe(c)} (${group.length})</h2><div class="grid">${group.map(card).join("")}</div>` : "";
  }).join("") || `<p class="card">No donors match your search. Try different words or clear the filters.</p>`;
}

form.addEventListener("input", show);
form.addEventListener("submit", (event) => event.preventDefault());
form.addEventListener("reset", () => setTimeout(show));
show();
