const bookmarkImgUrl = chrome.runtime.getURL('assets/bookmark.png');
const PROBLEM_KEY = "PROBLEM_KEY";

const observer = new MutationObserver(() => {
    addBookmarkCTA();
});

observer.observe(document.body, {childList: true, subtree: true});

function addBookmarkCTA() {

    console.log("triggering..")

    if(!isOnProblemsPage() || document.getElementById("add-bookmark-cta")) {
        return;
    }

    const bookmarkCTA = document.createElement('img');
    bookmarkCTA.id = "add-bookmark-cta";
    bookmarkCTA.src = bookmarkImgUrl;
    bookmarkCTA.style.height = "30px";
    bookmarkCTA.style.width = "30px";

    const titleElement = document.getElementsByTagName("h4")[0];
    titleElement.parentNode.insertAdjacentElement("afterEnd", bookmarkCTA);

    bookmarkCTA.addEventListener("click", addNewBookmarkHandler);
}

function isOnProblemsPage() {
    return window.location.pathname.startsWith("/problems/");
}

async function addNewBookmarkHandler() {
    const problemUrl = window.location.href;
    const id = extractId(problemUrl);
    const name = document.getElementsByClassName("font-rubik text-fg-grey-primary text-xl leading-[130%] font-bold")[0].textContent;

    const bookmarks = await getCurrentBookmarks();

    if(bookmarks.some((bookmark) => bookmark.id === id)) {
        return;
    }

    const bookmarkObj = {
        id: id,
        name: name,
        url: problemUrl
    };

    const updatedBookmarks = [...bookmarks, bookmarkObj];

    chrome.storage.sync.set({PROBLEM_KEY: updatedBookmarks}, () => {
        console.log("Updated bookmarks = ", updatedBookmarks);
    });
}

function extractId(url) {
    
    const id = new URL(url).pathname
        .split("/")       
        .filter(Boolean)
        .pop()
        ?.toLowerCase() ?? "";

    console.log("extractId " + id); 

    return id;
}

function getCurrentBookmarks() {
    return new Promise((resolve, reject) => {
        chrome.storage.sync.get([PROBLEM_KEY], (results) => {
            resolve(results[PROBLEM_KEY] || []);
        });
    });
}