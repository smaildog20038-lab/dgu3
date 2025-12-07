// Данные о животных
const animals = [
    {
        id: 1,
        name: "Барсик",
        type: "cat",
        age: "2 года",
        gender: "Мальчик",
        time: "3 месяца",
        description: "Ласковый и игривый котик. Очень общительный, любит сидеть на коленях. Приучен к лотку и когтеточке.",
        emoji: "🐱"
    },
    {
        id: 2,
        name: "Шарик",
        type: "dog",
        age: "4 года",
        gender: "Мальчик",
        time: "6 месяцев",
        description: "Верный и преданный пёс. Прошел курс дрессировки, знает основные команды. Любит долгие прогулки.",
        emoji: "🐶"
    },
    {
        id: 3,
        name: "Мурка",
        type: "cat",
        age: "1 год",
        gender: "Девочка",
        time: "2 месяца",
        description: "Стеснительная, но очень добрая кошечка. Нуждается в терпеливом хозяине. Очень аккуратная.",
        emoji: "😺"
    },
    {
        id: 4,
        name: "Рекс",
        type: "dog",
        age: "3 года",
        gender: "Мальчик",
        time: "4 месяца",
        description: "Энергичная и умная собака. Быстро учится, любит игры с мячом. Нуждается в активных прогулках.",
        emoji: "🐕"
    }
];

// Загрузка страницы
document.addEventListener('DOMContentLoaded', function() {
    // Мобильное меню
    const menuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');
    
    if (menuBtn && navMenu) {
        menuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
        
        // Закрытие меню при клике на ссылку
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });
    }
    
    // Плавная прокрутка
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Форма подписки
    const form = document.getElementById('subscribeForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input').value;
            if (email) {
                alert(`Спасибо за подписку! Мы отправим новости на ${email}`);
                this.reset();
            }
        });
    }
    
    // Год в футере
    const year = document.getElementById('currentYear');
    if (year) {
        year.textContent = new Date().getFullYear();
    }
    
    // Загрузка животных
    loadAnimals();
    setupModal();
});

// Загрузка карточек животных
function loadAnimals() {
    const grid = document.getElementById('animalsGrid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    animals.forEach(animal => {
        const card = document.createElement('div');
        card.className = 'animal-card';
        card.dataset.id = animal.id;
        
        card.innerHTML = `
            <div class="animal-icon ${animal.type}">${animal.emoji}</div>
            <div class="animal-content">
                <h3>${animal.name}</h3>
                <div class="animal-details">
                    <span>${animal.age}</span>
                    <span>${animal.gender}</span>
                </div>
                <p>В приюте: ${animal.time}</p>
            </div>
        `;
        
        card.addEventListener('click', () => openModal(animal));
        grid.appendChild(card);
    });
}

// Модальное окно
function setupModal() {
    const modal = document.getElementById('animalModal');
    const closeBtn = document.querySelector('.close-modal');
    const adoptBtn = document.getElementById('adoptBtn');
    
    if (!modal) return;
    
    // Закрытие модального окна
    closeBtn?.addEventListener('click', () => {
        modal.style.display = 'none';
    });
    
    // Закрытие при клике вне окна
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
    
    // Кнопка "Забрать домой"
    if (adoptBtn) {
        adoptBtn.addEventListener('click', () => {
            const name = document.getElementById('modalName').textContent;
            alert(`Спасибо! Мы свяжемся с вами по поводу ${name}.`);
            modal.style.display = 'none';
        });
    }
}

// Открытие модального окна
function openModal(animal) {
    const modal = document.getElementById('animalModal');
    if (!modal) return;
    
    // Заполнение данных
    document.getElementById('modalName').textContent = animal.name;
    document.getElementById('modalAge').textContent = animal.age;
    document.getElementById('modalGender').textContent = animal.gender;
    document.getElementById('modalTime').textContent = animal.time;
    document.getElementById('modalDescription').textContent = animal.description;
    
    // Иконка животного
    const modalImage = document.getElementById('modalImage');
    if (modalImage) {
        modalImage.textContent = animal.emoji;
        modalImage.className = 'modal-image';
        modalImage.classList.add(animal.type);
    }
    
    // Показ модального окна
    modal.style.display = 'flex';
}