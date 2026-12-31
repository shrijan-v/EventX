// Public responder URL only. Leave empty until verified.
const registrationUrl = "https://docs.google.com/forms/d/e/1FAIpQLSf6GbDK9AZ50GTmXzvdkyrFRINcoyC9VjKoEGg4WK9CLfi7pg/viewform?usp=header";

function isResponderLink(value) {
    try {
        const url = new URL(value);
        return url.protocol === "https:" && !url.username && !url.password &&
            ((url.host === "forms.gle" && /^\/[\w-]+\/?$/.test(url.pathname)) ||
             (url.host === "docs.google.com" &&
              /^\/forms\/(?:u\/\d+\/)?d\/(?:e\/)?[\w-]+\/viewform\/?$/.test(url.pathname)));
    } catch {
        return false;
    }
}

if (isResponderLink(registrationUrl)) {
    document.querySelectorAll("[data-register]").forEach(link => {
        link.href = registrationUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
    });
    if (location.pathname === "/pages/register.html") location.replace(registrationUrl);
} else if (location.pathname === "/pages/register.html") {
    document.querySelector("[data-register]").remove();
}
