document.addEventListener("DOMContentLoaded", function () {
    var menuBtn = document.getElementById("mobile-menu-btn");
    var mobileMenu = document.getElementById("mobile-menu");

    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener("click", function () {
            mobileMenu.classList.toggle("hidden");
        });

        var links = mobileMenu.querySelectorAll("a");
        links.forEach(function (link) {
            link.addEventListener("click", function () {
                mobileMenu.classList.add("hidden");
            });
        });
    }

    var messages = document.querySelectorAll(".animate-slide-in");
    messages.forEach(function (msg) {
        setTimeout(function () {
            msg.style.transition = "opacity 0.5s ease";
            msg.style.opacity = "0";
            setTimeout(function () {
                msg.remove();
            }, 500);
        }, 4000);
    });
});
