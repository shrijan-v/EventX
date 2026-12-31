const eventsGrid = document.getElementById("eventsGrid");
const eventSearch = document.getElementById("eventSearch");
const categoryFilter = document.getElementById("categoryFilter");
const noEvents = document.getElementById("noEvents");

function displayEvents(eventList) {

    eventsGrid.innerHTML = "";

    noEvents.hidden = eventList.length !== 0;

    eventList.forEach(event => {

        const card = document.createElement("article");
        card.className = "event-card";

        const image = document.createElement("img");
        image.src = event.image;
        image.alt = event.title;
        image.loading = "lazy";


        const content = document.createElement("div");
        content.className = "event-card-content";

        const category = document.createElement("span");
        category.className = "event-category";
        category.textContent = event.category;

        const title = document.createElement("h2");
        title.textContent = event.title;

        const description = document.createElement("p");
        description.textContent = event.description;

        const details = document.createElement("p");
        details.className = "event-meta";
        details.textContent =
            new Date(event.date + "T12:00:00").toLocaleDateString("en-IN") +
            " • " + event.location;

        const button = document.createElement("a");
        button.className = "event-button";
        button.href = `/pages/event-details.html?id=${encodeURIComponent(event.id)}`;
        button.textContent = "View Details";

        content.append(category, title, description, details, button);
        card.append(image, content);

        eventsGrid.appendChild(card);
    });
}

function filterEvents() {

    const search = eventSearch.value.toLowerCase().trim();
    const category = categoryFilter.value;

    const filtered = events.filter(event => {

        const matchesSearch =
            event.title.toLowerCase().includes(search) ||
            event.description.toLowerCase().includes(search) ||
            event.location.toLowerCase().includes(search);

        const matchesCategory =
            category === "all" || event.category === category;

        return matchesSearch && matchesCategory;
    });

    displayEvents(filtered);
}

eventSearch.addEventListener("input", filterEvents);
categoryFilter.addEventListener("change", filterEvents);

displayEvents(events);
