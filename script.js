// ==============================
// نخ و طناب پلاستیکی آریا
// script.js
// ==============================

// منوی موبایل
const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector("nav");

menuBtn.addEventListener("click", () => {
    nav.classList.toggle("active");
});

// تغییر رنگ هدر هنگام اسکرول
const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        header.style.background = "#082b66";
        header.style.boxShadow = "0 5px 20px rgba(0,0,0,.25)";

    } else {

        header.style.background = "#0d47a1";
        header.style.boxShadow = "none";

    }

});

// دکمه بازگشت به بالا
const topBtn = document.createElement("button");

topBtn.innerHTML = "⬆";

topBtn.id = "topBtn";

document.body.appendChild(topBtn);

topBtn.style.position = "fixed";
topBtn.style.bottom = "25px";
topBtn.style.left = "25px";
topBtn.style.width = "50px";
topBtn.style.height = "50px";
topBtn.style.border = "none";
topBtn.style.borderRadius = "50%";
topBtn.style.background = "#1565c0";
topBtn.style.color = "#fff";
topBtn.style.fontSize = "22px";
topBtn.style.cursor = "pointer";
topBtn.style.display = "none";
topBtn.style.zIndex = "999";

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.onclick = () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

};

// نمایش تدریجی بخش‌ها
const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0px)";

        }

    });

}, {

    threshold: 0.2

});

sections.forEach(section => {

    section.style.opacity = "0";
    section.style.transform = "translateY(60px)";
    section.style.transition = ".8s";

    observer.observe(section);

});

// پیام ارسال فرم
const form = document.querySelector("form");

form.addEventListener("submit", function(e){

    e.preventDefault();

    alert("پیام شما با موفقیت ثبت شد.");

    form.reset();

});
document.querySelectorAll(".gallery-item img").forEach(function (img) {

    img.addEventListener("click", function () {

        img.classList.toggle("gallery-zoom");

    });

});