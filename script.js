// 1. БАЗА ДАННЫХ ВОПРОСОВ ДЛЯ ТЕСТА-СИМУЛЯТОРА
const quizQuestions = [
    {
        appClass: "telegram-theme",
        appHeader: "Входящее сообщение в Telegram",
        sender: "🤖 Поддержка Telegram",
        text: `«Ваш аккаунт будет заблокирован через 24 часа. Для подтверждения личности перейдите по ссылке: <span class="fake-link">telegraam-security.ru/login</span>»`,
        options: ["Срочно перейду и введу данные", "Игнорирую, это фишинг"],
        correct: 2,
        explanation: {
            title: "Фишинг в мессенджере",
            text: "Обрати внимание на адрес ссылки в сообщении: <code>telegraam-security.ru</code>. В слове Telegram добавлена лишняя буква 'а'. Это классический сайт-двойник. Официальная поддержка никогда не шлет такие требования."
        }
    },
    {
        appClass: "discord-theme",
        appHeader: "Входящее сообщение в Discord",
        sender: "👾 Одноклассник Макс",
        text: `«Привет! Тут раздают бесплатный Discord Nitro на год, я уже забрал! Забирай быстрее, пока лазейку не закрыли: <span class="fake-link">nitro-drop-free.com</span>»`,
        options: ["Кликну и заберу бонус, Макс врать не станет.", "Не буду кликать. Напишу Максу в другой соцсети или позвоню."],
        correct: 2,
        explanation: {
            title: "Подарок в Discord от друга",
            text: "Аккаунт твоего друга Макса взломали, и теперь хакерский бот рассылает вирусную ссылку всем его контактам. Бесплатный сыр бывает только в мышеловке. Если бы ты перешел по ссылке, твой аккаунт тоже бы угнали для рассылки спама."
        }
    },
    {
        appClass: "telegram-theme",
        appHeader: "Входящее сообщение в Telegram",
        sender: "⚙️ Неизвестный бот",
        text: `«Подозрительный аккаунт предлагает скачать читы для игры, но просит отключить антивирус. Твои действия?»`,
        options: ["Скачаю, читы же нужны", "Не буду качать, это вирус"],
        correct: 2,
        explanation: {
            title: "Опасное ПО",
            text: "Отключение антивируса ради сомнительного софта — прямой путь к потере всех паролей и данных. Под видом читов хакеры заставляют жертв отключать защиту, чтобы заразить компьютер троянами."
        }
    }
];

let currentQuestionIndex = 0;

// Функция инициализации и отрисовки текущего вопроса теста
function loadQuestion() {
    const q = quizQuestions[currentQuestionIndex];
    
    document.getElementById("current-question-num").textContent = currentQuestionIndex + 1;
    
    const screen = document.querySelector(".sim-screen");
    screen.className = "sim-screen " + q.appClass;
    
    document.getElementById("sim-app-header").textContent = q.appHeader;
    document.getElementById("sim-sender").textContent = q.sender;
    document.getElementById("sim-text").innerHTML = q.text;
    
    document.getElementById("btn-option1").textContent = q.options[0];
    document.getElementById("btn-option2").textContent = q.options[1];
}

// Запуск первого вопроса сразу при загрузке страницы
window.onload = function() {
    loadQuestion();
};

// Функция проверки ответа пользователя
function submitAnswer(chosenOption) {
    const q = quizQuestions[currentQuestionIndex];
    const modal = document.getElementById("modal");
    const modalBody = document.getElementById("modal-body");
    const nextBtn = document.getElementById("modal-next-btn");
    
    if (chosenOption === q.correct) {
        modalBody.innerHTML = `
            <h2 style="color: var(--neon-green)">✅ Отлично! Ты распознал уловку.</h2>
            <p><b>Разбор специалиста:</b> ${q.explanation.text}</p>
        `;
    } else {
        modalBody.innerHTML = `
            <h2 style="color: var(--neon-red)">❌ Ошибка! Это опасно.</h2>
            <p><b>Разбор специалиста:</b> ${q.explanation.text}</p>
        `;
    }
    
    // Если есть куда идти дальше — показываем кнопку «Следующий вопрос»
    if (currentQuestionIndex < quizQuestions.length - 1) {
        nextBtn.style.display = "block";
    } else {
        nextBtn.style.display = "none";
        modalBody.innerHTML += `<p style="margin-top:20px; font-weight:bold; color:var(--neon-blue);">🎉 Поздравляем! Ты прошел все интерактивные тесты-симуляторы!</p>`;
    }
    
    modal.style.display = "flex";
}

// Переключение на следующий вопрос
function nextQuestion() {
    currentQuestionIndex++;
    loadQuestion();
    closeModal();
}

// 2. ФУНКЦИИ ДЛЯ РАБОТЫ ПАНЕЛИ S.O.S. (DASHBOARD)
function showSosModal(type) {
    const modal = document.getElementById("modal");
    const modalBody = document.getElementById("modal-body");
    document.getElementById("modal-next-btn").style.display = "none"; // Прячем кнопку теста
    
    const sosData = {
        shantaj: `
            <h2 style="color: var(--neon-red)">🚨 Алгоритм: Шантаж и травля</h2>
            <p>1. <b>Прекрати общение:</b> Ничего не отправляй и не отвечай злоумышленнику.</p>
            <p>2. <b>Собери улики:</b> Сделай скриншоты угроз и профиля шантажиста.</p>
            <p>3. <b>Защити профиль:</b> Заблокируй аккаунт обидчика.</p>
            <p>4. <b>Обратись за помощью:</b> Обязательно расскажи родителям или взрослым.</p>
        `,
        vzlom: `
            <h2 style="color: var(--neon-blue)">🔓 Алгоритм: Восстановление аккаунта</h2>
            <p>1. <b>Проверь сессии:</b> Зайди в настройки безопасности и нажми "Завершить другие сеансы".</p>
            <p>2. <b>Смени пароль:</b> Создай сложный пароль (буквы, цифры, знаки).</p>
            <p>3. <b>Включи 2FA:</b> Активируй двухфакторный вход.</p>
        `,
        stranger: `
            <h2 style="color: var(--neon-green)">👤 Алгоритм: Подозрительный незнакомец</h2>
            <p>1. <b>Держи дистанцию:</b> Не делись личной информацией (адрес, школа, телефон).</p>
            <p>2. <b>Не верь ссылкам:</b> Не принимай файлы и не переходи по ссылкам.</p>
        `
    };
    
    modalBody.innerHTML = sosData[type];
    modal.style.display = "flex";
}

// 3. ЗАКРЫТИЕ MODAL OKHA
function closeModal() {
    document.getElementById("modal").style.display = "none";
}

window.onclick = function(event) {
    const modal = document.getElementById("modal");
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

// 4. РАСКРЫТИЕ ЧАСТЫХ ВОПРОСОВ (FAQ)
function toggleFaq(button) {
    const faqItem = button.parentElement;
    faqItem.classList.toggle("active");
}
