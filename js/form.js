document.addEventListener('DOMContentLoaded', () => {
    const myForm = document.getElementById('contactForm');
    const emailField = document.getElementById('email');
    const msgField = document.getElementById('message');
    const errEmail = document.getElementById('emailError');
    const errMsg = document.getElementById('messageError');
    const success = document.getElementById('formSuccess');

    myForm.addEventListener('submit', (e) => {
        e.preventDefault(); 
        let checkOk = true;
        
        // регулярка для пошти
        const re = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
        if (!re.test(emailField.value)) {
            errEmail.textContent = 'Неправильний формат email';
            checkOk = false;
        } else {
            errEmail.textContent = '';
        }

        // перевірка довжини
        if (msgField.value.trim().length < 5) {
            errMsg.textContent = 'Мінімум 5 символів';
            checkOk = false;
        } else {
            errMsg.textContent = '';
        }

        // якщо все ок - зберігаємо
        if (checkOk) {
            const data = {
                mail: emailField.value,
                text: msgField.value,
                time: new Date().toISOString()
            };
            
            localStorage.setItem('portfolio-feedback', JSON.stringify(data));

            success.textContent = 'Дані відправлено!';
            success.classList.remove('hidden');
            myForm.reset();

            // ховаємо плашку через 4 сек
            setTimeout(() => {
                success.classList.add('hidden');
            }, 4000);
        }
    });
});