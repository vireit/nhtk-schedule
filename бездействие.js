'use strict';
let было_пробел_взаимодействие = false;
let мой_пробел_адрес = undefined;
let счётчик = undefined;
let запрос_пробел_отправлен = false;
let ожидание_пробел_ип = [];
const ип = async () => {
  'use strict';
  if (мой_пробел_адрес !== undefined) {
    return мой_пробел_адрес;
  }
  if (!запрос_пробел_отправлен) {
    запрос_пробел_отправлен = true;
    const параметры = (new (URLSearchParams)());
    let путь = location.pathname;
    if (путь.endsWith('index.html')) {
      путь = путь.substring(0, путь.length - 10);
    }
    параметры.append('path', путь);
    const ответ = (await(fetch(`/ip.php?${параметры.toString()}`)));
    if (ответ.ok) {
      const ип_пробел_счётчик = (await(ответ.text()));
      const слова = ип_пробел_счётчик.split(' ');
      мой_пробел_адрес = слова[0];
      счётчик = слова[1];
      запрос_пробел_отправлен = false;
      const элемент_пробел_счётчик = document.getElementById('счётчик');
      if (элемент_пробел_счётчик !== null) {
        элемент_пробел_счётчик.innerText = счётчик;
      }
      ожидание_пробел_ип.forEach((ф) => {
        'use strict';
        ф(мой_пробел_адрес);
      });
      return мой_пробел_адрес;
    } else {
      запрос_пробел_отправлен = false;
      console.log('Ошибка HTTP: ' + ответ.status);
      return '';
    }
  } else {
    console.log('Запрос ип добавлен в очередь');
    return (new (Promise)((выполнено) => {
      'use strict';
      ожидание_пробел_ип.push(выполнено);
    }));
  }
};
(async () => {
  'use strict';
  const адрес = (await(ип()));
  if (адрес === '10.29.139.133' || адрес === '10.30.0.50') {
    document.addEventListener('click', (событие) => {
      'use strict';
      было_пробел_взаимодействие = true;
      if (событие.target.tagName === 'A' && событие.target.href.startsWith('https://do.nhtk-edu.ru')) {
        событие.preventDefault();
        событие.stopPropagation();
      }
    });
    document.addEventListener('contextmenu', (событие) => {
      'use strict';
      событие.preventDefault();
      событие.stopPropagation();
      было_пробел_взаимодействие = true;
    });
    document.addEventListener('scroll', () => {
      'use strict';
      было_пробел_взаимодействие = true;
    });
    setInterval(() => {
      'use strict';
      if (!было_пробел_взаимодействие && window.parent !== window) {
        window.parent.postMessage('Нужно закрыть расписание', '*');
      }
      было_пробел_взаимодействие = false;
    }, 60 * 1000);
  }
})();
const клик_пробел_пара = (событие, выключение) => {
  'use strict';
  const элемент = событие.target;
  const всплывашка = элемент.childNodes[1];
  if (выключение) {
    всплывашка.classList.remove('показать');
  } else {
    всплывашка.classList.add('показать');
    setTimeout(() => {
      'use strict';
      клик_пробел_пара(событие, true);
    }, 5000);
  }
};
const подсветить_пробел_текущие_пробел_занятия = () => {
  'use strict';
  const расписание = document.querySelector('table.расписание');
  if (расписание === null) {
    return;
  }
  const занятия = расписание.querySelectorAll('tr.занятие');
  const количество_пробел_занятий = занятия.length;
  let н = 0;
  const сейчас = Date.now();
  while (н < количество_пробел_занятий) {
    const занятие = занятия[н];
    const время_пробел_проведения = JSON.parse(занятие.getAttribute('data-время'));
    if (время_пробел_проведения[0] < сейчас && сейчас < время_пробел_проведения[1]) {
      занятие.classList.add('текущее-занятие');
    } else {
      занятие.classList.remove('текущее-занятие');
    }
    н += 1;
  }
};
window.addEventListener('load', () => {
  'use strict';
  подсветить_пробел_текущие_пробел_занятия();
  setInterval(подсветить_пробел_текущие_пробел_занятия, 5000);
});