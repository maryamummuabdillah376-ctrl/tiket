 document.addEventListener("DOMContentLoaded", function () {

    // AOS ANIMATION
    if (typeof AOS !== "undefined") {
        AOS.init({
            duration: 900,
            once: true,
            offset: 80
        });
    }

    // MOBILE NAVBAR
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    menuToggle.addEventListener("click", function () {
        navMenu.classList.toggle("show");
    });

    // CLOSE MENU AFTER CLICK
    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", function () {
            navMenu.classList.remove("show");
        });
    });

    // NAVBAR SCROLLSPY
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-link");

    function updateScrollSpy() {
        let current = "";

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;

            if (window.scrollY >= sectionTop) {
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + current) {
                link.classList.add("active");
            }
        });
    }

    window.addEventListener("scroll", updateScrollSpy);
    updateScrollSpy();

    // EVENT SEARCH AND FILTER
    const searchInput = document.getElementById("searchInput");
    const searchBtn = document.getElementById("searchBtn");
    const locationFilter = document.getElementById("locationFilter");
    const eventCards = document.querySelectorAll(".event-card");
    const categoryButtons = document.querySelectorAll(".category-card");
    const noResults = document.getElementById("noResults");

    let selectedCategory = "";

    function filterEvents() {
        const keyword = searchInput.value.toLowerCase().trim();
        const location = locationFilter.value;

        let visibleCount = 0;

        eventCards.forEach(card => {
            const title = card.querySelector("h3").textContent.toLowerCase();
            const category = card.dataset.category;
            const cardLocation = card.dataset.location;

            const matchesSearch = title.includes(keyword);
            const matchesCategory = !selectedCategory ||
                category === selectedCategory;
            const matchesLocation = !location ||
                cardLocation === location;

            const show = matchesSearch &&
                matchesCategory &&
                matchesLocation;

            card.style.display = show ? "block" : "none";

            if (show) visibleCount++;
        });

        noResults.hidden = visibleCount !== 0;
    }

    searchBtn.addEventListener("click", filterEvents);

    searchInput.addEventListener("input", filterEvents);
    locationFilter.addEventListener("change", filterEvents);

    searchInput.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            filterEvents();
        }
    });

    // CATEGORY FILTER
    categoryButtons.forEach(button => {
        button.addEventListener("click", function () {
            const category = button.dataset.category;

            if (selectedCategory === category) {
                selectedCategory = "";
            } else {
                selectedCategory = category;
            }

            categoryButtons.forEach(item => {
                item.classList.remove("selected");
            });

            if (selectedCategory) {
                button.classList.add("selected");
            }

            filterEvents();

            document.getElementById("events").scrollIntoView({
                behavior: "smooth"
            });
        });
    });

    // CONTACT FORM
    const contactForm = document.getElementById("contactForm");

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const subject = document.getElementById("contactSubject").value.trim();
        const message = document.getElementById("contactMessage").value.trim();

        if (!name || !email || !subject || !message) {
            alert("Mohon lengkapi semua formulir.");
            return;
        }

        alert("Terima kasih " + name +
            "! Pesan kamu berhasil diproses dalam simulasi website.");

        contactForm.reset();
    });

});