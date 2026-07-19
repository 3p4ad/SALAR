// ==============================
// SALAR Furniture
// script.js
// ==============================

// Mobile Menu

const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

if (menuBtn && navMenu) {

    menuBtn.addEventListener("click", () => {

        navMenu.classList.toggle("show");

    });

}

// Close Menu After Clicking Link

const navLinks = document.querySelectorAll("#navMenu a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("show");

    });

});

// Contact Form

const form = document.querySelector(".contact-form form");

if (form) {

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        const name = form.querySelector('input[type="text"]').value;
        const email = form.querySelector('input[type="email"]').value;
        const phone = form.querySelector('input[type="tel"]').value;
        const message = form.querySelector("textarea").value;

        const text =`
طلب جديد من موقع SALAR

الاسم: ${name}

البريد: ${email}

الهاتف: ${phone}

الرسالة:
${message}`;

        const whatsapp =
`https://wa.me/9647830929916?text=${encodeURIComponent(text)}`;

        window.open(whatsapp, "_blank");

    });

}