// Handles your frontend UI logic.
const PROBLEM_KEY = "PROBLEM_KEY";
const PLAY_KEY = "PLAY";
const DELETE_KEY = "DELETE";

const assetsMap = {
    PLAY_KEY: chrome.runtime.getURL('assets/play.png'),
    DELETE_KEY: chrome.runtime.getURL('assets/delete.png')
}

const bookmarkSection = document.getElementById("bookmarks");

document.addEventListener("DOMContentLoaded", () => {
    chrome.storage.sync.get([PROBLEM_KEY], (data) => {
        const bookmarks = data[PROBLEM_KEY] || [];
        viewBookmarks(bookmarks);
    });
});

function viewBookmarks(bookmarks) {

    bookmarkSection.innerHTML = "";

    if(bookmarks.length === 0) {
        bookmarkSection.innerHTML = "<i>No bookmarks to show </i>";
        return;
    }

    bookmarks.forEach(bookmark => addNewBookmark(bookmark));
}

function addNewBookmark(bookmark) {
    const newBookmark = document.createElement("div");
    const bookmarkTitle = document.createElement("div");
    const bookmarkControls = document.createElement("div");

    bookmarkTitle.textContent = bookmark.name;
    bookmarkTitle.classList.add("bookmark-title");

    setControlAttributes(assetsMap[PLAY_KEY], onPlay, bookmarkControls);
    setControlAttributes(assetsMap[DELETE_KEY], onDelete, bookmarkControls);
    bookmarkControls.classList.add("bookmark-controls");

    newBookmark.classList.add("bookmark");

    newBookmark.append(bookmarkTitle);
    newBookmark.append(bookmarkControls);

    newBookmark.setAttribute("url", bookmark.url);
    newBookmark.setAttribute("bookmark-id", bookmark.id);

    bookmarkSection.appendChild(newBookmark);
}

function setControlAttributes(src, handler, parentDiv) {
    const controlElement = document.createElement("img");
    controlElement.src = src;
    controlElement.addEventListener("click", handler);
    parentDiv.appendChild(controlElement);
}

function onPlay(event) {

}

function onDelete(event) {

}