// 1. Navbar Değişimi: Sayfa kaydırıldığında menüye gölge ve renk ekler
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.backgroundColor = '#ffffff';
        header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    } else {
        header.style.backgroundColor = 'transparent';
        header.style.boxShadow = 'none';
    }
});

// 2. Yumuşak Geçiş (Smooth Scroll) Destekleyici
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const hedef = document.querySelector(this.getAttribute('href'));
        if (hedef) {
            e.preventDefault();
            hedef.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// 3. Sıkça Sorulan Sorular (Akordeon Menü)
const faqItems = document.querySelectorAll(".faq-item");
faqItems.forEach(item => {
    const question = item.querySelector(".faq-question");
    question.addEventListener("click", () => {
        faqItems.forEach(faq => {
            if (faq !== item) {
                faq.classList.remove("active");
            }
        });
        item.classList.toggle("active");
    });
});
