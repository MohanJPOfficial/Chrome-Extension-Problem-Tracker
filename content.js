// content.js
// Author:
// Author URI: https://
// Author Github URI: https://www.github.com/
// Project Repository URI: https>://github.com/
// Description: Handles all the webpage level activities (e.g. manipulating page data, etc.)
// License: MIT

window.addEventListener("load", addBookmarkCTA);

const bookmarkImgUrl = chrome.runtime.getURL('assets/bookmark.png');

function addBookmarkCTA() {
    const bookmarkCTA = document.createElement('img');
    bookmarkCTA.id = "add-bookmark-cta";
    bookmarkCTA.src = bookmarkImgUrl;
    bookmarkCTA.style.height = "30px";
    bookmarkCTA.style.width = "30px";

    const titleElement = document.getElementsByTagName("h4")[0];
    titleElement.parentNode.insertAdjacentElement("afterEnd", bookmarkCTA);
}