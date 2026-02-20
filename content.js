chrome.storage.sync.get(["enabledSites"], (result) => {
  const enabledSites = result.enabledSites || [];
  const currentHost = window.location.hostname;

  if (enabledSites.includes(currentHost)) {
    enableDarkMode();
  }
});

function enableDarkMode() {
  const style = document.createElement("style");
  style.id = "custom-dark-mode";
  style.textContent = `
    html {
      filter: invert(1) hue-rotate(180deg);
      background: #111 !important;
    }

    img, video {
      filter: invert(1) hue-rotate(180deg);
    }
  `;
  document.head.appendChild(style);
}
