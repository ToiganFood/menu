function openMenu(event) {
    event.preventDefault();
    window.open('https://drive.google.com/file/d/your-menu-file-id/view', '_blank');
}

function openVacancies(event) {
    event.preventDefault();
    const modalBody = document.getElementById('modalBody');
    modalBody.innerHTML = `
        <h2 class="modal-title">Вакансии</h2>
        
        <div class="modal-section">
            <div class="vacancy-card">
                <h4>Повар</h4>
                <p><strong>Требования:</strong></p>
                <ul>
                    <li>Опыт работы от 2 лет в кухне восточной или европейской кухни</li>
                    <li>Знание технологий приготовления традиционных блюд</li>
                    <li>Ответственность и внимательность к деталям</li>
                    <li>Соблюдение санитарных норм</li>
                </ul>
                <p><strong>Условия:</strong></p>
                <ul>
                    <li>График работы: 5/2</li>
                    <li>Официальное трудоустройство</li>
                    <li>Конкурентная заработная плата</li>
                </ul>
                <a href="https://wa.me/77769419119?text=Здравствуйте!%20Интересует%20вакансия%20Повара" class="contact-button">Откликнуться</a>
            </div>

            <div class="vacancy-card">
                <h4>Помощник повара</h4>
                <p><strong>Требования:</strong></p>
                <ul>
                    <li>Желание учиться и развиваться в кулинарии</li>
                    <li>Готовность к физическим нагрузкам</li>
                    <li>Аккуратность и чистоплотность</li>
                    <li>Опыт приветствуется, но не обязателен</li>
                </ul>
                <p><strong>Условия:</strong></p>
                <ul>
                    <li>График работы: 5/2 или 6/1</li>
                    <li>Обучение на рабочем месте</li>
                    <li>Карьерный рост</li>
                </ul>
                <a href="https://wa.me/77769419119?text=Здравствуйте!%20Интересует%20вакансия%20Помощника%20повара" class="contact-button">Откликнуться</a>
            </div>

            <div class="vacancy-card">
                <h4>Водитель-курьер</h4>
                <p><strong>Требования:</strong></p>
                <ul>
                    <li>Водительские права категории B</li>
                    <li>Опыт вождения от 3 лет</li>
                    <li>Знание города</li>
                    <li>Пунктуальность и ответственность</li>
                </ul>
                <p><strong>Условия:</strong></p>
                <ul>
                    <li>Гибкий график</li>
                    <li>Оплата за смену + бонусы</li>
                    <li>Корпоративный автомобиль или компенсация ГСМ</li>
                </ul>
                <a href="https://wa.me/77769419119?text=Здравствуйте!%20Интересует%20вакансия%20Водителя-курьера" class="contact-button">Откликнуться</a>
            </div>
        </div>
    `;
    showModal();
}

function openCooperation(event) {
    event.preventDefault();
    const modalBody = document.getElementById('modalBody');
    modalBody.innerHTML = `
        <h2 class="modal-title">Сотрудничество</h2>
        
        <div class="modal-section">
            <div class="cooperation-card">
                <h4>Поставщики продуктов</h4>
                <p>Мы всегда ищем надежных поставщиков качественных продуктов:</p>
                <ul>
                    <li>Мясо и птица (баранина, говядина, курица)</li>
                    <li>Овощи и зелень</li>
                    <li>Молочные продукты</li>
                    <li>Специи и приправы</li>
                </ul>
                <p><strong>Требования:</strong> наличие необходимых документов, стабильные поставки, конкурентные цены</p>
                <a href="https://wa.me/77769419119?text=Здравствуйте!%20Хочу%20обсудить%20сотрудничество%20как%20поставщик" class="contact-button">Связаться</a>
            </div>

            <div class="cooperation-card">
                <h4>Корпоративные заказы</h4>
                <p>Организуем питание для:</p>
                <ul>
                    <li>Корпоративных мероприятий</li>
                    <li>Офисных обедов</li>
                    <li>Банкетов и торжеств</li>
                    <li>Кейтеринга на выезде</li>
                </ul>
                <p><strong>Условия:</strong> индивидуальное меню, скидки при больших объемах, пунктуальная доставка</p>
                <a href="https://wa.me/77769419119?text=Здравствуйте!%20Интересует%20корпоративное%20питание" class="contact-button">Оставить заявку</a>
            </div>

            <div class="cooperation-card">
                <h4>Партнерство с кафе и ресторанами</h4>
                <p>Предлагаем сотрудничество заведениям общепита:</p>
                <ul>
                    <li>Поставка полуфабрикатов</li>
                    <li>Готовые блюда для меню</li>
                    <li>Эксклюзивные рецепты</li>
                    <li>Выгодные условия для постоянных партнеров</li>
                </ul>
                <a href="https://wa.me/77769419119?text=Здравствуйте!%20Хочу%20обсудить%20партнерство" class="contact-button">Обсудить партнерство</a>
            </div>
        </div>
    `;
    showModal();
}

function showComingSoon(event, feature) {
    event.preventDefault();
    const modalBody = document.getElementById('modalBody');
    modalBody.innerHTML = `
        <h2 class="modal-title">${feature}</h2>
        <div class="modal-section">
            <div class="cooperation-card" style="text-align: center;">
                <p style="font-size: 48px; margin-bottom: 20px;">🎉</p>
                <h4>Скоро запустим!</h4>
                <p>Мы работаем над этой функцией и скоро она будет доступна.</p>
                <p>Следите за обновлениями!</p>
                <a href="https://wa.me/77769419119?text=Здравствуйте!%20Хочу%20узнать%20про%20бонусную%20программу" class="contact-button">Узнать подробности</a>
            </div>
        </div>
    `;
    showModal();
}

function showModal() {
    const modal = document.getElementById('modal');
    modal.style.display = 'block';
    setTimeout(() => {
        modal.classList.add('show');
    }, 10);
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('modal');
    modal.classList.remove('show');
    setTimeout(() => {
        modal.style.display = 'none';
    }, 300);
    document.body.style.overflow = 'auto';
}

window.addEventListener('click', (event) => {
    const modal = document.getElementById('modal');
    if (event.target === modal) {
        closeModal();
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        const modal = document.getElementById('modal');
        if (modal.classList.contains('show')) {
            closeModal();
        }
    }
});