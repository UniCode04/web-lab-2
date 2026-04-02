document.getElementById('registrationForm').addEventListener('submit', function(event) {
    event.preventDefault();

    let isValid = true;

    // Очищаємо попередні помилки і приховуємо повідомлення про успіх
    document.querySelectorAll('.error-message').forEach(el => el.textContent = '');
    document.getElementById('successMessage').classList.add('hidden');

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    // Перевірка імені
    if (name === '') {
        document.getElementById('nameError').textContent = "Ім'я не може бути порожнім.";
        isValid = false;
    }

    // Перевірка Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        document.getElementById('emailError').textContent = "Введіть коректний Email.";
        isValid = false;
    }

    // Перевірка пароля
    if (password.length < 6) {
        document.getElementById('passwordError').textContent = "Пароль має бути мінімум 6 символів.";
        isValid = false;
    }

    // Перевірка збігу паролів
    if (password !== confirmPassword || confirmPassword === '') {
        document.getElementById('confirmPasswordError').textContent = "Паролі не збігаються.";
        isValid = false;
    }

    // Якщо всі дані коректні
    if (isValid) {
        document.getElementById('successMessage').classList.remove('hidden');
        document.getElementById('registrationForm').reset();
    }
});
