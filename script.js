const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const question = document.getElementById('question');
const bgMusic = document.getElementById('bgMusic');
const container = document.getElementById('butterflies-container');

let yesScale = 1;
let noScale = 1;

// Включаем музыку при первом же клике по сайту
document.addEventListener('click', () => {
    bgMusic.play().catch(() => { /* Игнорим блок автоплея */ });
}, { once: true });

// Функция генерации бабочек Ху Тао
function createButterfly() {
    const butterfly = document.createElement('div');
    butterfly.classList.add('butterfly');
    butterfly.innerText = '🦋';
    butterfly.style.left = Math.random() * 100 + 'vw';
    butterfly.style.animationDuration = Math.random() * 3 + 4 + 's'; // от 4 до 7 сек
    
    // Рандомный оттенок огня для бабочки
    const colors = ['#de2f42', '#f7a361', '#ff4d4d'];
    butterfly.style.color = colors[Math.floor(Math.random() * colors.length)];
    butterfly.style.textShadow = `0 0 10px ${butterfly.style.color}`;

    container.appendChild(butterfly);

    setTimeout(() => {
        butterfly.remove();
    }, 7000);
}

// Спавним бабочек каждые 400мс
setInterval(createButterfly, 400);

// Экстремальное поведение кнопок
noBtn.addEventListener('mouseover', () => {
    // Телепортация "Нет"
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth - 40);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight - 40);
    noBtn.style.position = 'fixed';
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;

    // "Да" становится больше, "Нет" — меньше!
    yesScale += 0.15;
    noScale -= 0.1;

    yesBtn.style.transform = `scale(${yesScale})`;
    noBtn.style.transform = `scale(${noScale})`;

    if (noScale <= 0.3) {
        noBtn.style.display = 'none'; // Если слишком долго отказывает — кнопка просто исчезает
    }
});

// Победный финал
yesBtn.addEventListener('click', () => {
    question.innerHTML = 'Хи-хи, это была стопроцентная гарантия! Моё сердце принадлежит тебе. Погнали пить чай и устраивать уютный вечер! 🧧❤️🔥';
    
    // Скрываем "Нет", если она еще осталась
    noBtn.style.display = 'none';
    
    // Ультимативный масштаб для "Да"
    yesBtn.style.transform = 'scale(1.2)';
    yesBtn.style.background = 'linear-gradient(45deg, #ff4d4d, #ffcc00)';
    yesBtn.innerText = 'Ура! Ты в моем сердце навсегда! 🥰';
    yesBtn.disabled = true;

    // Взрывной спавн бабочек в честь победы
    for (let i = 0; i < 30; i++) {
        setTimeout(createButterfly, i * 50);
    }
});