const siteInput = document.getElementById("siteInput");
const addButton = document.getElementById("addSite");
const siteList = document.getElementById("siteList");
const emptyState = document.getElementById("emptyState");

// Normalize domains (remove protocol, www, paths)
function normalizeDomain(domain) {
  domain = domain.trim().toLowerCase();
  domain = domain.replace(/^https?:\/\//, "");
  domain = domain.replace(/^www\./, "");
  domain = domain.split("/")[0];
  return domain;
}

// Load sites from storage
function loadSites() {
  chrome.storage.sync.get(["enabledSites"], (result) => {
    const sites = result.enabledSites || [];
    renderSites(sites);
  });
}

// Render sites list
function renderSites(sites) {
  siteList.innerHTML = "";

  if (sites.length === 0) {
    emptyState.textContent = "No sites added yet.";
    return;
  }

  emptyState.textContent = "";

  sites
    .sort()
    .forEach(site => {
      const li = document.createElement("li");

      const span = document.createElement("span");
      span.textContent = site;

      const removeBtn = document.createElement("button");
      removeBtn.textContent = "Remove";
      removeBtn.className = "remove-btn";
      removeBtn.addEventListener("click", () => removeSite(site));

      li.appendChild(span);
      li.appendChild(removeBtn);
      siteList.appendChild(li);
    });
}

// Add a site
function addSite() {
  let newSite = normalizeDomain(siteInput.value);
  if (!newSite) return;

  chrome.storage.sync.get(["enabledSites"], (result) => {
    const sites = result.enabledSites || [];

    if (!sites.includes(newSite)) {
      sites.push(newSite);
      chrome.storage.sync.set({ enabledSites: sites }, loadSites);
    }

    siteInput.value = "";
  });
}

// Remove a site
function removeSite(siteToRemove) {
  chrome.storage.sync.get(["enabledSites"], (result) => {
    const sites = result.enabledSites || [];
    const updated = sites.filter(site => site !== siteToRemove);

    chrome.storage.sync.set({ enabledSites: updated }, loadSites);
  });
}

// Event listeners
addButton.addEventListener("click", addSite);

siteInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addSite();
});

// Initial load
loadSites();