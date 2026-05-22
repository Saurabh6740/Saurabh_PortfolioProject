(function () {
    // Smooth scrolling on navigation click
    const controls = document.querySelectorAll(".control");
    controls.forEach(button => {
        button.addEventListener("click", function(e) {
            e.preventDefault();
            const targetId = this.dataset.id;
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: "smooth" });
            }
        });
    });

    // Theme toggle
    const themeBtn = document.querySelector(".theme-btn");
    if (themeBtn) {
        themeBtn.addEventListener("click", () => {
            document.body.classList.toggle("light-mode");
        });
    }

    // ScrollSpy: highlight active button in menu based on intersection
    const sections = document.querySelectorAll("header, section");
    const observerOptions = {
        root: null,
        rootMargin: "-40% 0px -40% 0px",
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute("id");
                const currentActive = document.querySelector(".active-btn");
                if (currentActive) {
                    currentActive.classList.remove("active-btn");
                }
                const newActive = document.querySelector(`.control[data-id="${id}"]`);
                if (newActive) {
                    newActive.classList.add("active-btn");
                }
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });
})();
