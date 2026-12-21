import './style.css';
// Содержимое заметок хранится отдельно от разметки.
const articles = {
  concrete: {
    title: 'Честность материала',
    text: 'Бетон не скрывает способ своего изготовления: на поверхности остаются швы опалубки, следы стяжек и мелкие неровности. При боковом свете эти случайные детали превращаются в рисунок. Материал становится особенно выразительным в сочетании с деревом, растениями и прозрачным стеклом.'
  },
  city: {
    title: 'Пауза в городской ткани',
    text: 'Город состоит не только из зданий, но и из расстояний между ними. Небольшой двор, скамья в тени дерева или широкий проход меняют темп прогулки. Хорошо спроектированное пространство даёт возможность идти дальше, задержаться или встретиться с человеком.'
  },
  rhythm: {
    title: 'Ритм фасада',
    text: 'Повторение одинаковых элементов помогает глазу считывать размер здания. Стоит изменить один интервал — появляется акцент. Ритм не обязательно должен быть строгим: чередование широких и узких проёмов делает фасад живым.'
  }
};

// При смене фильтра показываем только подходящие заметки.
const filters = document.querySelectorAll('.filter');
const notes = document.querySelectorAll('.note');
const status = document.querySelector('#filter-status');

filters.forEach(button => {
  button.addEventListener('click', () => {
    const category = button.dataset.filter;
    filters.forEach(item => {
      item.classList.toggle('is-active', item === button);
      item.setAttribute('aria-pressed', String(item === button));
    });
    let count = 0;
    notes.forEach(note => {
      note.hidden = category !== 'all' && note.dataset.category !== category;
      if (!note.hidden) count++;
    });
    status.textContent = 'Показано заметок: ' + count;
  });
});

// Открываем текст выбранной заметки в диалоговом окне.
const dialog = document.querySelector('#note-dialog');
document.querySelectorAll('.read').forEach(button => {
  button.addEventListener('click', () => {
    const note = articles[button.dataset.note];
    document.querySelector('#note-title').textContent = note.title;
    document.querySelector('#note-text').textContent = note.text;
    dialog.showModal();
  });
});
document.querySelector('#close-note').addEventListener('click', () => dialog.close());
