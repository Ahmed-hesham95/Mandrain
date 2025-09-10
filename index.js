// JavaScript للتحكم في القائمة المتحركة على الهواتف
document.addEventListener("DOMContentLoaded", function () {
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const navMenu = document.getElementById("navMenu");

  mobileMenuBtn.addEventListener("click", function () {
    navMenu.classList.toggle("show");

    // تغيير الأيقونة عند النقر
    const icon = mobileMenuBtn.querySelector("i");
    if (navMenu.classList.contains("show")) {
      icon.classList.remove("fa-bars");
      icon.classList.add("fa-times");
    } else {
      icon.classList.remove("fa-times");
      icon.classList.add("fa-bars");
    }
  });

  // إغلاق القائمة عند النقر على رابط
  const navLinks = document.querySelectorAll("nav a");
  navLinks.forEach((link) => {
    link.addEventListener("click", function () {
      navMenu.classList.remove("show");
      const icon = mobileMenuBtn.querySelector("i");
      icon.classList.remove("fa-times");
      icon.classList.add("fa-bars");
    });
  });

  // تأثيرات التمرير السلس للروابط
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();

      const targetId = this.getAttribute("href");
      if (targetId === "#") return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 80, // تعويض للشريط العلوي
          behavior: "smooth",
        });
      }
    });
  });

  // إضافة تأثير عند التمرير
  window.addEventListener("scroll", function () {
    const elements = document.querySelectorAll(
      ".product-card, .offer-card, .contact-info"
    );

    elements.forEach((element) => {
      const position = element.getBoundingClientRect().top;
      const screenPosition = window.innerHeight / 1.3;

      if (position < screenPosition) {
        element.style.opacity = 1;
        element.style.transform = "translateY(0)";
      }
    });
  });

  // تهيئة العناصر للتحريك
  const animatedElements = document.querySelectorAll(
    ".product-card, .offer-card, .contact-info"
  );
  animatedElements.forEach((element) => {
    element.style.opacity = 0;
    element.style.transform = "translateY(20px)";
    element.style.transition = "opacity 0.5s ease, transform 0.5s ease";
  });

  // تشغيل التحريك عند التحميل
  window.dispatchEvent(new Event("scroll"));
});
