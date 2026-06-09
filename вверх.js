'use strict';
const доля_пробел_прокрутки = document.getElementById('доля прокрутки');
document.addEventListener('scroll', () => {
  'use strict';
  const высота_пробел_документа = document.documentElement.scrollHeight;
  const высота_пробел_области_пробел_просмотра = window.visualViewport.height;
  const вертикальное_пробел_смещение = window.scrollY;
  const коэффициент_пробел_прокрутки = вертикальное_пробел_смещение / (высота_пробел_документа - высота_пробел_области_пробел_просмотра);
  if (вертикальное_пробел_смещение > 100) {
    вверх.style.bottom = '20px';
  } else {
    вверх.style.bottom = '-80px';
  }
  доля_пробел_прокрутки.style.strokeDashoffset = (1 - коэффициент_пробел_прокрутки) * 100.531;
});
вверх.addEventListener('click', () => {
  'use strict';
  document.body.scrollIntoView({behavior: 'smooth'});
});