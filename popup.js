// Toggle dark mode button
document.getElementById("toggle").addEventListener("click", async () => {
  const [tab] = await chrome.tabs.query({
    active: true,
    currentWindow: true
  });

  const host = new URL(tab.url).hostname;

  chrome.storage.sync.get(["enabledSites"], (result) => {
    let enabledSites = result.enabledSites || [];

    if (enabledSites.includes(host)) {
      enabledSites = enabledSites.filter(site => site !== host);
    } else {
      enabledSites.push(host);
    }

    chrome.storage.sync.set({ enabledSites }, () => {
      chrome.tabs.reload();
    });
  });
});


// Manage Sites button
document.getElementById("openSettings").addEventListener("click", () => {
  chrome.runtime.openOptionsPage();
});
