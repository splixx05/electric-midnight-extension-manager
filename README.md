# ⚡ Electric Midnight Extension Manager

A sleek, modern extension manager featuring an **Electric Midnight** dark-mode theme for quick and organized management of your browser extensions.

![Preview](preview.png)

## ✨ Features

* **Modern Dark Theme:** High-contrast "Electric Midnight" color scheme designed for comfortable, eye-friendly browsing.
* **Quick Management:** Easily manage, enable, or disable your browser extensions directly from a compact popup menu.
* **Lightweight & Fast:** Minimal footprint and instant load times with zero external dependencies (Vanilla JS & CSS).
* **Customizable Styling:** Clean separation of color and design variables (`var.css`) for effortless customization.

## 📁 Project Structure

```text
Electric-Midnight-Extension-Manager/
├── manifest.json    # Browser extension configuration file
├── popup.html       # HTML structure for the extension popup
├── popup.js         # Core logic for managing and interacting with extensions
├── style.css        # Main stylesheet for layout and UI components
├── var.css          # CSS custom properties (colors, typography, spacing)
├── icon.png         # Extension icon for the browser toolbar
└── preview.png      # UI preview screenshot
```

## 🚀 Installation (Manual / Developer Mode)

Since this extension is packaged as a local archive, you can easily install it via Developer Mode in any Chromium-based browser (Google Chrome, Microsoft Edge, Brave, Vivaldi, etc.):

1. **Extract:** Download `Electric-Midnight-Extension-Manager.zip` and extract it to a folder on your computer.
2. **Open Extensions Page:** Open your browser and navigate to `chrome://extensions/` (or `edge://extensions/` for Microsoft Edge).
3. **Enable Developer Mode:** Toggle on **Developer mode** in the top-right corner.
4. **Load Extension:** Click **Load unpacked** in the top-left corner.
5. **Select Folder:** Choose the extracted `Electric-Midnight-Extension-Manager` folder.
6. **Done!** The extension icon will now appear in your browser toolbar (you may need to pin it via the puzzle piece icon).

## 🎨 Customization

Want to tweak the colors of the *Electric Midnight* theme? Simply open `var.css` in your preferred text editor and modify the CSS custom properties (variables) to match your style. Afterward, reload the extension on your `chrome://extensions/` page to apply the changes.

## 📄 License

This project is licensed under the [MIT License](LICENSE) – feel free to use, modify, and distribute it as you wish.