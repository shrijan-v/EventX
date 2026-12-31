// EVENTX ANIMATION JAVASCRIPT

document.addEventListener("DOMContentLoaded", function () {

    console.log("EVENTX animations initialized!");

});

/* =====================================
   EVENTX ANIME ANIMATION CONTROLLER
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    // Stop decorative animations for reduced-motion users
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    /* =================================
       SAKURA PETAL GENERATOR
    ================================= */

    let sakuraLayer = document.querySelector(".sakura-layer");

    if (!sakuraLayer) {
        sakuraLayer = document.createElement("div");
        sakuraLayer.className = "sakura-layer";
        document.body.appendChild(sakuraLayer);
    }

    const petalCount = 18;

    for (let i = 0; i < petalCount; i++) {

        const petal = document.createElement("span");

        petal.className = "sakura-petal";

        petal.style.left = Math.random() * 100 + "%";

        petal.style.animationDuration =
            (9 + Math.random() * 12) + "s";

        petal.style.animationDelay =
            (-Math.random() * 20) + "s";

        petal.style.width =
            (8 + Math.random() * 9) + "px";

        petal.style.height =
            (12 + Math.random() * 10) + "px";

        sakuraLayer.appendChild(petal);
    }

    /* =================================
       PREMIUM 3D EVENT CARD TILT
    ================================= */

    const cardSelectors = [
        ".event-card",
        ".event-item",
        ".event-card-wrapper",
        "[data-event-card]"
    ].join(",");

    function activateCardAnimations() {

        const cards = document.querySelectorAll(cardSelectors);

        cards.forEach(card => {

            if (card.dataset.tiltReady === "true") return;

            card.dataset.tiltReady = "true";

            card.addEventListener("mousemove", (e) => {

                if (window.matchMedia("(hover: none)").matches) {
                    return;
                }

                const rect = card.getBoundingClientRect();

                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateX =
                    ((y - centerY) / centerY) * -5;

                const rotateY =
                    ((x - centerX) / centerX) * 5;

                card.style.transform =
                    `perspective(900px)
                     rotateX(${rotateX}deg)
                     rotateY(${rotateY}deg)
                     translateY(-8px)`;
            });

            card.addEventListener("mouseleave", () => {

                card.style.transform = "";

            });

        });
    }

    activateCardAnimations();

    // Support cards added later by events.js
    const observer = new MutationObserver(() => {
        activateCardAnimations();
    });

    observer.observe(document.body, {
        childList: true,
        subtree: true
    });

});
