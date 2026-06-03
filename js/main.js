document.addEventListener('DOMContentLoaded', () => {
    
    // скрол анімація
    const elements = document.querySelectorAll('.anim-item');
    
    const obs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    }, { threshold: 0.15 }); 
    
    elements.forEach(el => obs.observe(el));

    // мобільне меню
    const nav = document.getElementById('navMenu');
    const header = document.querySelector('.header');
    const themeSwitcher = document.getElementById('themeSwitcher');
    
    const mobBtn = document.createElement('button');
    mobBtn.innerHTML = '☰';
    mobBtn.style.cssText = `
        display: none; background: none; border: none; 
        font-size: 28px; cursor: pointer; color: var(--md-sys-color-on-background);
    `;
    
    header.insertBefore(mobBtn, themeSwitcher);

    const checkSize = () => {
        if (window.innerWidth <= 576) {
            mobBtn.style.display = 'block';
            nav.style.display = 'none'; 
            nav.style.flexDirection = 'column';
            nav.style.position = 'absolute';
            nav.style.top = '100%';
            nav.style.left = '0';
            nav.style.width = '100%';
            nav.style.borderRadius = '0 0 var(--radius-m) var(--radius-m)';
        } else {
            mobBtn.style.display = 'none';
            nav.style.display = 'flex';
            nav.style.flexDirection = 'row';
            nav.style.position = 'static';
        }
    };

    window.addEventListener('resize', checkSize);
    checkSize(); // перевірка при загрузці

    mobBtn.addEventListener('click', () => {
        if (nav.style.display === 'none') {
            nav.style.display = 'flex';
        } else {
            nav.style.display = 'none';
        }
    });
});