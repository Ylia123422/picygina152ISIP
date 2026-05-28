// Ждём, пока страница полностью загрузится
document.addEventListener('DOMContentLoaded', function() {

    // Находим кнопку «Записаться» по классу
    const button = document.querySelector('.btn-record');

    // Добавляем обработчик клика: когда нажали на кнопку — выполни функцию
    button.addEventListener('click', function() {
        // Показываем простое окно с сообщением
        alert('Спасибо за заявку! Мы с вами свяжемся.');
    });

});
