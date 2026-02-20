const siteInput = document.getElementById("siteInput");
const addButton = document.getElementById("addSite");
const siteList = document.getElementById("siteList");

function loadSites() {
  chrome.storage.sync.get(["enabledSites"], (result) => {
    const sites = result.enabledSites || [];
    renderSites(sites);
  });
}

function renderSites(sites) {
  siteList.innerHTML = "";

  sites.forEach(site => {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = site;

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.onclick = () => removeSite(site);

    li.appendChild(span);
    li.appendChild(removeBtn);
    siteList.appendChild(li);
  });
}

function addSite() {
  const newSite = siteInput.value.trim().toLowerCase();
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

function removeSite(siteToRemove) {
  chrome.storage.sync.get(["enabledSites"], (result) => {
    const sites = result.enabledSites || [];
    const updated = sites.filter(site => site !== siteToRemove);

    chrome.storage.sync.set({ enabledSites: updated }, loadSites);
  });
}

addButton.addEventListener("click", addSite);

loadSites();
