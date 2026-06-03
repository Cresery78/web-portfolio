document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('themeSwitcher');
    const b = document.body;
    
    // тягнемо збережену тему
    const currentTheme = localStorage.getItem('portfolio-theme');

    if (currentTheme === 'dark') {
        b.classList.add('dark-theme');
        btn.textContent = 'Світла тема';
    } else {
        btn.textContent = 'Темна тема';
    }

    // клік по кнопці
    btn.addEventListener('click', () => {
        b.classList.toggle('dark-theme');

        if (b.classList.contains('dark-theme')) {
            localStorage.setItem('portfolio-theme', 'dark');
            btn.textContent = 'Світла тема';
        } else {
            localStorage.setItem('portfolio-theme', 'light');
            btn.textContent = 'Темна тема';
        }
    });
});