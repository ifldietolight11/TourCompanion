function searchTours() {
    const query = document.getElementById('searchInput').value.trim().toLowerCase();
    if (!query) {
        alert('Введите название направления для поиска');
        return;
    }
    const cards = document.querySelectorAll('.card');
    let found = false;
    cards.forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        if (title.includes(query)) {
            card.style.display = 'block';
            found = true;
        } else {
            card.style.display = 'none';
        }
    });
    if (!found) {
        alert('Направления "' + query + '" не найдено. Попробуйте другой запрос.');
        cards.forEach(c => c.style.display = 'block');
    }
}

document.getElementById('bookingForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Заявка на бронирование успешно отправлена! Мы свяжемся с вами в ближайшее время.');
    this.reset();
});

document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Сообщение отправлено. Спасибо за обратную связь!');
    this.reset();
});

document.querySelectorAll('.btn-book').forEach(btn => {
    btn.addEventListener('click', function() {
        document.getElementById('booking-form').scrollIntoView({ behavior: 'smooth' });
    });
});