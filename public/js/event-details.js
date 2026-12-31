
const detailsContainer = document.getElementById("eventDetails");

// Get event ID from the website URL
const params = new URLSearchParams(window.location.search);
const eventId = params.get("id");

// Find the selected event
const selectedEvent = events.find(event => event.id === eventId);

if (selectedEvent) {

    detailsContainer.innerHTML = `
        <img
            class="details-image"
            src="${selectedEvent.image}"
            alt="${selectedEvent.title}"
        >

        <div class="details-content">

            <span class="event-category">
                ${selectedEvent.category}
            </span>

            <h1>${selectedEvent.title}</h1>

            <p>${selectedEvent.description}</p>

            <h2>About This Event</h2>

            <p>${selectedEvent.about}</p>

            <div class="details-info">

                <div class="info-box">
                    <strong>Event ID</strong>
                    <p>${selectedEvent.id}</p>
                </div>

                <div class="info-box">
                    <strong>Date</strong>
                    <p>${new Date(selectedEvent.date + "T12:00:00").toLocaleDateString("en-IN")}</p>
                </div>

                <div class="info-box">
                    <strong>Time</strong>
                    <p>${selectedEvent.time}</p>
                </div>

                <div class="info-box">
                    <strong>Location</strong>
                    <p>${selectedEvent.location}</p>
                </div>

                <div class="info-box">
                    <strong>Venue</strong>
                    <p>${selectedEvent.venue}</p>
                </div>

                <div class="info-box">
                    <strong>Organizer</strong>
                    <p>${selectedEvent.organizer}</p>
                </div>

                <div class="info-box">
                    <strong>Registration Fee</strong>
                    <p>${selectedEvent.fee}</p>
                </div>

                <div class="info-box">
                    <strong>Eligibility</strong>
                    <p>${selectedEvent.eligibility}</p>
                </div>

            </div>

            <h2>Event Agenda</h2>

            <ul class="agenda">
                ${selectedEvent.agenda.map(item =>
                    `<li>${item}</li>`
                ).join("")}
            </ul>

            <a data-register href="/pages/register.html" class="event-button">Register Now</a>

            <a href="/#events" class="event-button">
                ← Back to Events
            </a>

        </div>
    `;

    document.title = selectedEvent.title + " | EventX";

} else {

    detailsContainer.innerHTML = `
        <h1>Event Not Found</h1>
        <p>Sorry, the requested event could not be found.</p>
        <a href="/#events" class="event-button">
            Back to Events
        </a>
    `;
}
