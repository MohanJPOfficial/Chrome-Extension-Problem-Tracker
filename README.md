# AZ Problem Tracker

Save [AlgoZenith](https://maang.in/) problems to a to-do list in Chrome and reopen them from the **My Problems** popup. The bookmark button appears on problem pages under `https://maang.in/problems/`.

## Install in Chrome

1. Clone the repository or download and extract the ZIP.

   ```sh
   git clone https://github.com/MohanJPOfficial/Chrome-Extension-Problem-Tracker.git
   ```

2. Open `chrome://extensions/` and enable **Developer mode**.
3. Click **Load unpacked** and select the project folder containing [manifest.json](manifest.json).
4. Look for **Leetcode Problem Tracker** in Chrome’s extensions menu. This is the display name in the manifest.
5. Refresh any problem pages you already have open.

Chrome loads the extension directly from the project folder. No build step is required.

## Track problems

1. Open a problem on [maang.in](https://maang.in/) and click the bookmark icon near the problem title. Saving the same problem twice adds only one entry.
2. Open the extension from Chrome’s extensions menu to see **My Problems**.
3. Use the controls beside each saved title. The first opens the problem in a new tab. The second removes it from the list.

The popup may show broken images for these controls because the icon keys in [popup.js](popup.js) differ from the keys used to look them up.

## Development

This Manifest V3 extension uses HTML, CSS, and JavaScript.

- [manifest.json](manifest.json) defines the site match, popup, background service worker, and permissions (`storage` and `tabs`).
- [content.js](content.js) watches for page changes, inserts the bookmark button, and saves each problem’s title, URL, and ID. It uses the last segment of the URL path in lowercase as the ID to prevent duplicates.
- [popup.html](popup.html), [popup.css](popup.css), and [popup.js](popup.js) display the saved list and handle opening and removing problems.

Both scripts use `chrome.storage.sync` to share the list under `PROBLEM_KEY`.

After editing the extension, click **Reload** on its card at `chrome://extensions/` and refresh the problem page. To check persistence, bookmark a problem twice, confirm it appears once, then remove it and reopen the popup.

## License

[MIT](LICENSE)
