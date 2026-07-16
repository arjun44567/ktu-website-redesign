document.addEventListener("DOMContentLoaded", () => {

    /* ==========================================
       MOBILE NAVIGATION
    ========================================== */

    const navToggleBtn = document.getElementById("navToggleBtn");
    const navList = document.getElementById("navList");

    if (navToggleBtn && navList) {

        navToggleBtn.addEventListener("click", () => {
            navList.classList.toggle("nav-list--open");
        });

    }

    /* ==========================================
       SINGLE PAGE ROUTING
    ========================================== */

    const routingLinks = document.querySelectorAll(".spa-route");
    const allViews = document.querySelectorAll(".page-view");
    const navLinks = document.querySelectorAll(".nav-link");

    routingLinks.forEach(link => {

        link.addEventListener("click", (e) => {

            e.preventDefault();

            const target = link.dataset.target;

            if (!target) return;

            allViews.forEach(view => {
                view.style.display = "none";
            });

            const activeView = document.getElementById(`view-${target}`);

            if (activeView) {
                activeView.style.display = "block";
            }

            navLinks.forEach(item => {

                item.classList.remove("active");
                item.removeAttribute("aria-current");

                if (item.dataset.target === target) {
                    item.classList.add("active");
                    item.setAttribute("aria-current", "page");
                }

            });

            if (navList) {
                navList.classList.remove("nav-list--open");
            }

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    });

    /* ==========================================
       STATISTICS COUNTER
    ========================================== */

    const counters = document.querySelectorAll(".stat-number");

    if (counters.length) {

        const observer = new IntersectionObserver((entries) => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                const counter = entry.target;
                const text = counter.textContent.trim();

                const target = parseInt(text.replace(/[^0-9]/g, ""));

                const suffix = text.replace(/[0-9,]/g, "");

                let current = 0;

                const increment = Math.max(1, Math.ceil(target / 100));

                const timer = setInterval(() => {

                    current += increment;

                    if (current >= target) {

                        current = target;

                        clearInterval(timer);

                    }

                    counter.textContent =
                        current.toLocaleString() + suffix;

                }, 20);

                observer.unobserve(counter);

            });

        }, {
            threshold: 0.4
        });

        counters.forEach(counter => observer.observe(counter));

    }

});
function logout(){

sessionStorage.removeItem("ktuLoggedIn");

window.location.href="login.html";

}