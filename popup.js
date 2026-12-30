document.addEventListener("DOMContentLoaded", () => {
  const listContainer = document.getElementById("extension-list");
  const searchInput = document.getElementById("search");
  let extensions = [];
  let pinnedIds = [];

  function loadExtensions() {
    chrome.storage.local.get({ pinnedExtensions: [] }, (data) => {
      pinnedIds = data.pinnedExtensions;

      chrome.management.getAll((allExts) => {
        const selfId = chrome.runtime.id;
        extensions = allExts.filter(
          (ext) => ext.type === "extension" && ext.id !== selfId,
        );
        renderCurrentList();
      });
    });
  }

  function renderCurrentList() {
    const query = searchInput.value.toLowerCase();
    const filtered = extensions.filter((ext) =>
      ext.name.toLowerCase().includes(query),
    );
    renderExtensions(filtered);
  }

  function renderExtensions(extList) {
    listContainer.innerHTML = "";

    if (extList.length === 0) {
      listContainer.innerHTML = `<div style="text-align:center; padding: 16px; color: #b4c9ff;">No extension found!</div>`;
      return;
    }

    extList.sort((a, b) => {
      const aPinned = pinnedIds.includes(a.id);
      const bPinned = pinnedIds.includes(b.id);

      if (aPinned !== bPinned) {
        return aPinned ? -1 : 1;
      }
      if (a.enabled !== b.enabled) {
        return a.enabled ? -1 : 1;
      }
      return a.name.localeCompare(b.name);
    });

    extList.forEach((ext) => {
      const isPinned = pinnedIds.includes(ext.id);
      const card = document.createElement("div");
      card.className = `ext-card ${ext.enabled ? "" : "disabled"} ${isPinned ? "pinned" : ""}`;

      const iconUrl =
        ext.icons && ext.icons.length > 0
          ? ext.icons[ext.icons.length - 1].url
          : "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16'><path fill='%2394a3b8' d='M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z'/></svg>";

      card.innerHTML = `
        <div class="ext-info">
          <img class="ext-icon" src="${iconUrl}" alt="">
          <span class="ext-name" title="${ext.name}">${ext.name}</span>
        </div>
        <div class="ext-actions">
          <button class="btn-pin ${isPinned ? "active" : ""}" data-id="${ext.id}" title="${isPinned ? "Unpin" : "Pin"}">
            
          </button>
          <label class="switch">
            <input type="checkbox" data-id="${ext.id}" ${ext.enabled ? "checked" : ""}>
            <span class="slider"></span>
          </label>
          <button class="btn-uninstall" data-id="${ext.id}" title="Uninstall">✕</button>
        </div>
      `;

      // Pin-Button Logik
      const pinBtn = card.querySelector(".btn-pin");
      pinBtn.addEventListener("click", () => {
        const id = pinBtn.getAttribute("data-id");
        if (pinnedIds.includes(id)) {
          pinnedIds = pinnedIds.filter((item) => item !== id);
        } else {
          pinnedIds.push(id);
        }

        chrome.storage.local.set({ pinnedExtensions: pinnedIds }, () => {
          renderCurrentList();
        });
      });

      const toggle = card.querySelector('input[type="checkbox"]');
      toggle.addEventListener("change", (e) => {
        const id = e.target.getAttribute("data-id");
        const newState = e.target.checked;
        chrome.management.setEnabled(id, newState, () => {
          ext.enabled = newState;
          card.classList.toggle("disabled", !newState);
        });
      });

      const uninstallBtn = card.querySelector(".btn-uninstall");
      uninstallBtn.addEventListener("click", () => {
        const id = uninstallBtn.getAttribute("data-id");
        chrome.management.uninstall(id, { showConfirmDialog: true }, () => {
          pinnedIds = pinnedIds.filter((item) => item !== id);
          chrome.storage.local.set({ pinnedExtensions: pinnedIds });
          loadExtensions();
        });
      });

      listContainer.appendChild(card);
    });
  }

  searchInput.addEventListener("input", () => {
    renderCurrentList();
  });

  loadExtensions();
});
