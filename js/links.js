const STORAGE_KEY = "dashboard_links";

function loadLinks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const links = raw ? JSON.parse(raw) : [];
    console.log(`[links] Loaded ${links.length} saved link(s).`);
    return links;
  } catch (error) {
    console.error("[links] Could not load saved links:", error);
    return [];
  }
}

function saveLinks(links) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(links));
  console.log(`[links] Saved ${links.length} link(s).`);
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
    console.warn("[links] Initialization skipped: link manager elements not found.");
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
        console.log(`[links] Link removed; ${savedLinks.length} remaining.`);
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
    console.log(`[links] Link added; ${savedLinks.length} total.`);
    nameInput.value = "";
    urlInput.value = "";
    nameInput.focus();
  });
  renderLinks();
  console.log("[links] Manager initialized.");
}

initLinkManager();
