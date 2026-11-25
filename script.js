
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
        const isOpen = mainNav.classList.toggle("is-open");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );
    });
}


const modal = document.querySelector(".video-modal");
const modalVideo = modal?.querySelector("video");
const closeButton = modal?.querySelector(".modal-close");

const videoButtons = document.querySelectorAll("[data-video]");

videoButtons.forEach(button => {

    button.addEventListener("click", () => {

        if (!modal || !modalVideo) return;

        modalVideo.src = button.dataset.video;

        modal.classList.add("is-open");

        modalVideo.play().catch(() => {});

    });

});


function closeVideo() {

    if (!modal || !modalVideo) return;

    modalVideo.pause();

    modalVideo.removeAttribute("src");

    modalVideo.load();

    modal.classList.remove("is-open");

}

closeButton?.addEventListener("click", closeVideo);


modal?.addEventListener("click", event => {

    if (event.target === modal) {
        closeVideo();
    }

});


document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeVideo();
    }

});


const contactForm = document.querySelector(".contact-form");

contactForm?.addEventListener("submit", event => {

    event.preventDefault();

    const message = contactForm.querySelector(".form-note");

    message.textContent =
        "Thank you! Your message has been received in this demo.";

    message.classList.add("success");

    contactForm.reset();

});
