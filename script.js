// === ТЁМНАЯ ТЕМА ===
const кнопкаТемы = document.getElementById('кнопкаТемы');
const телоСтраницы = document.body;

if (localStorage.getItem('тема') === 'тёмная') {
  телоСтраницы.classList.add('тёмная');
}

кнопкаТемы.addEventListener('click', () => {
  телоСтраницы.classList.toggle('тёмная');
  if (телоСтраницы.classList.contains('тёмная')) {
    localStorage.setItem('тема', 'тёмная');
  } else {
    localStorage.removeItem('тема');
  }
});

// === СОВЕТ ПЛОВЦУ ===
const советЭлемент = document.getElementById('советЭлемент');
const кнопкаНовыйСовет = document.getElementById('кнопкаНовыйСовет');

const советыПловца = [
  "Сегодня фокус на технике дыхания.",
  "Плыви медленно, но с полной концентрацией.",
  "Не забудь про сауну после тренировки — восстановление важно!",
  "Каждый гребок — ближе к 25 км."
];

function датьСовет() {
  const индекс = Math.floor(Math.random() * советыПловца.length);
  советЭлемент.textContent = `"${советыПловца[индекс]}"`;
}

датьСовет();
кнопкаНовыйСовет.addEventListener('click', датьСовет);

// === ЦИТАТА ДНЯ ===
const цитатаЭлемент = document.getElementById('цитатаЭлемент');
const кнопкаЦитата = document.getElementById('кнопкаЦитата');

const цитаты = [
  "Код, как плавание: сначала трудно, потом — стихия.",
  "Маленькие шаги каждый день — большой результат через год."
];

function датьЦитату() {
  const индекс = Math.floor(Math.random() * цитаты.length);
  цитатаЭлемент.textContent = `"${цитаты[индекс]}"`;
}

датьЦитату();
кнопкаЦитата.addEventListener('click', датьЦитату);

// === TODO LIST ===
const формаЗадач = document.getElementById('формаЗадач');
const полеЗадачи = document.getElementById('полеЗадачи');
const списокЗадач = document.getElementById('списокЗадач');

let задачи = JSON.parse(localStorage.getItem('задачи')) || [];

function сохранитьИОбновить() {
  localStorage.setItem('задачи', JSON.stringify(задачи));
  отрисоватьЗадачи();
}

function отрисоватьЗадачи() {
  списокЗадач.innerHTML = '';
  задачи.forEach((задача, индекс) => {
    const элемент = document.createElement('li');
    
    const чекбокс = document.createElement('input');
    чекбокс.type = 'checkbox';
    чекбокс.checked = задача.выполнено;
    чекбокс.addEventListener('change', () => {
      задача.выполнено = чекбокс.checked;
      сохранитьИОбновить();
    });
    
    const текст = document.createElement('span');
    текст.textContent = задача.текст;
    if (задача.выполнено) {
      текст.classList.add('выполнено');
    }
    
    const кнопкаУдалить = document.createElement('button');
    кнопкаУдалить.textContent = 'Удалить';
    кнопкаУдалить.addEventListener('click', () => {
      задачи.splice(индекс, 1);
      сохранитьИОбновить();
    });
    
    элемент.appendChild(чекбокс);
    элемент.appendChild(текст);
    элемент.appendChild(кнопкаУдалить);
    списокЗадач.appendChild(элемент);
  });
}

формаЗадач.addEventListener('submit', (событие) => {
  событие.preventDefault();
  const текст = полеЗадачи.value.trim();
  if (!текст) return;
  
  задачи.push({ текст, выполнено: false });
  полеЗадачи.value = '';
  сохранитьИОбновить();
});

отрисоватьЗадачи();