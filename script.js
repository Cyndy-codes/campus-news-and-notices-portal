
const searchInput = document.getElementById("searchInput");
const clearButton = document.getElementById("clearSearch");

function getPosts() {
    return document.querySelectorAll(
        "#news .post, #notices .post, #events .post"
    );
}

function applySearch() {
    const searchText = searchInput.value.toLowerCase();

    getPosts().forEach(function(post) {
        const postContent = post.textContent.toLowerCase();

        if (postContent.includes(searchText)) {
            post.style.display = "block";
        } else {
            post.style.display = "none";
        }
    });
}

searchInput.addEventListener("input", applySearch);

clearButton.addEventListener("click", function() {
    searchInput.value = "";
    applySearch();
});

function saveAnnouncement(title, category, content) {
    const announcements = JSON.parse(
        localStorage.getItem("announcements") || "[]"
    );

    announcements.push({
        title: title,
        category: category,
        content: content
    });

    localStorage.setItem(
        "announcements",
        JSON.stringify(announcements)
    );
}

function loadAnnouncements() {
    const announcements = JSON.parse(
        localStorage.getItem("announcements") || "[]"
    );

    const containers = {
        news: document.getElementById("newsContainer"),
        notice: document.getElementById("noticesContainer"),
        event: document.getElementById("eventsContainer")
    };

    for (const category in containers) {
        if (!containers[category]) {
            console.error("Missing container:", category);
            return;
        }

        containers[category].innerHTML = "";
    }

    announcements.forEach(function(item, index) {
        const container = containers[item.category];

        if (!container) {
            return;
        }

        const article = document.createElement("article");
        article.className = "post";

        const heading = document.createElement("h3");
        heading.textContent = item.title;

        const paragraph = document.createElement("p");
        paragraph.textContent = item.content;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        article.appendChild(heading);
        article.appendChild(paragraph);
        article.appendChild(deleteButton);

        deleteButton.addEventListener("click", function() {
            const updatedAnnouncements = JSON.parse(
                localStorage.getItem("announcements") || "[]"
            );

            updatedAnnouncements.splice(index, 1);

            localStorage.setItem(
                "announcements",
                JSON.stringify(updatedAnnouncements)
            );

            loadAnnouncements();
        });

        container.appendChild(article);
    });

    applySearch();
}

const announcementForm =
    document.getElementById("announcementForm");

announcementForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const title = document.getElementById(
        "announcementTitle"
    ).value.trim();

    const category = document.getElementById(
        "announcementCategory"
    ).value;

    const content = document.getElementById(
        "announcementContent"
    ).value.trim();

    if (!title || !content) {
        alert("Please enter both a title and content.");
        return;
    }

    const containers = {
        news: document.getElementById("newsContainer"),
        notice: document.getElementById("noticesContainer"),
        event: document.getElementById("eventsContainer")
    };

    const container = containers[category];

    if (!container) {
        alert("Please select a valid category.");
        return;
    }

    saveAnnouncement(title, category, content);

    loadAnnouncements();

    alert("Announcement published successfully!");

    announcementForm.reset();
});

loadAnnouncements();
