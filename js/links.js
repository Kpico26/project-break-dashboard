const STORAGE_KEY = "dashboard_links";

function loadLinks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveLinks(links) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(links));
}

function normalizeUrl(url) {
  const trimmedUrl = url.trim();
  if (/^https?:\/\/.+/i.test(trimmedUrl)) {
    return trimmedUrl;
  }
  return `https://${trimmedUrl}`;
}

function initLinkManager() {
  const nameInput = document.getElementById("name-input");
  const urlInput = document.getElementById("url-input");
  const addButton =
    document.getElementById("add-link-btn") ||
    document.getElementById("add-link-button");
  const linksContainer =
    document.getElementById("link-container") ||
    document.getElementById("links-container");

  if (!nameInput || !urlInput || !addButton || !linksContainer) {
    return;
  }

  let savedLinks = loadLinks();
  function renderLinks() {
    linksContainer.innerHTML = "";
    savedLinks.forEach((link) => {
      const listItems = document.createElement("li");
      const anchor = document.createElement("a");
      const deleteButton = document.createElement("button");
      anchor.href = link.url;
      anchor.textContent = link.name;
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
      deleteButton.textContent = "X";
      deleteButton.type = "button";
      deleteButton.ariaLabel = `Eliminar ${link.name}`;
      deleteButton.addEventListener("click", () => {
        savedLinks = savedLinks.filter((item) => item.id !== link.id);
        saveLinks(savedLinks);
        renderLinks();
      });
      listItems.appendChild(anchor);
      listItems.appendChild(deleteButton);
      linksContainer.appendChild(listItems);
    });
  }
  addButton.addEventListener("click", () => {
    const name = nameInput.value.trim();
    const url = urlInput.value.trim();
    if (!name || !url) {
      alert("Por favor, complete ambos campos antes de agregar un enlace.");
      return;
    }
    const newLink = { id: Date.now(), name, url: normalizeUrl(url) };
    savedLinks.push(newLink);
    saveLinks(savedLinks);
    renderLinks();
    nameInput.value = "";
    urlInput.value = "";
    nameInput.focus();
  });
  renderLinks();
}

initLinkManager();
