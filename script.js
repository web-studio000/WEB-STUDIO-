// 1. Загрузчик шрифтов Google Fonts
(function() {
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = 'https://fonts.google' + 'api' + 's.' + 'com/css2?family=JetBrains+Mono:wght@400;600&family=Manrope:wght@400;500;700&family=Unbounded:wght@600;700&display=swap';
  document.head.appendChild(link);
})();

// 2. Сборка контактов и ссылок на проекты через JS
(function initLinks() {
  const tgUser = 'I6660000';
  const phoneRaw = '+7913' + '3648457';
  const phonePretty = '+7 (913) 364-84-57';

  document.querySelectorAll('.js-tg-link').forEach(el => {
    el.href = 'https://t.' + 'me/' + tgUser;
  });
  document.querySelectorAll('.js-tel-link').forEach(el => {
    el.href = 'tel:' + phoneRaw;
  });
  document.querySelectorAll('.js-tel-text').forEach(el => {
    el.textContent = phonePretty;
  });

  const gh = 'https://web-studio000.' + 'git' + 'hub.io/';
  const cards = document.querySelectorAll('.work-card');

  if (cards[0]) {
    const img0 = cards[0].querySelector('img');
    if (img0) img0.src = gh + 'Cyberpulse/images/hero-pc.jpg';
    cards[0].querySelector('a').href = gh + 'Cyberpulse/';
  }
  if (cards[1]) {
    const img1 = cards[1].querySelector('img');
    if (img1) img1.src = gh + 'Avtoad-site/images/hero.jpg';
    cards[1].querySelector('a').href = gh + 'Avtoad-site/';
  }
  if (cards[2]) {
    const img2 = cards[2].querySelector('img');
    if (img2) img2.src = gh + 'taiga-coffee/images/hero.jpg';
    cards[2].querySelector('a').href = gh + 'taiga-coffee/';
  }
})();

// 3. Мобильная шторка меню
const burgerBtn = document.getElementById('burgerBtn');
const navMenu = document.getElementById('navMenu');
if (burgerBtn && navMenu) {
  burgerBtn.addEventListener('click', () => navMenu.classList.toggle('open'));
  navMenu.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('click', () => navMenu.classList.remove('open'));
  });
}

// 4. Анимация выезда блоков при прокрутке
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('in-view');
  });
}, { threshold: 0.1 });
document.querySelectorAll('.scroll-item').forEach(el => observer.observe(el));

// 5. Модальные окна
const orderModal = document.getElementById('orderModal');
const legalModal = document.getElementById('legalModal');
const modalTitle = document.getElementById('modalTitle');
const modalTopicInput = document.getElementById('modalTopicInput');

document.querySelectorAll('.open-modal').forEach(btn => {
  btn.addEventListener('click', () => {
    const topic = btn.getAttribute('data-topic') || 'Обсудить проект';
    if (modalTitle) modalTitle.textContent = topic;
    if (modalTopicInput) modalTopicInput.value = topic;
    orderModal.classList.add('open');
  });
});

document.querySelectorAll('.close-modal').forEach(btn => {
  btn.addEventListener('click', () => orderModal.classList.remove('open'));
});

document.querySelectorAll('.open-legal').forEach(btn => {
  btn.addEventListener('click', () => legalModal.classList.add('open'));
});

document.querySelectorAll('.close-legal').forEach(btn => {
  btn.addEventListener('click', () => legalModal.classList.remove('open'));
});

// 6. Переключатель способа связи и отправка формы
document.querySelectorAll('.lead-form').forEach(form => {
  const btns = form.querySelectorAll('.ch-btn');
  const hiddenChannel = form.querySelector('input[name="channel"]');
  const contactInput = form.querySelector('.js-contact-input');

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const ch = btn.getAttribute('data-channel');
      if (hiddenChannel) hiddenChannel.value = ch;
      if (contactInput) {
        if (ch === 'Telegram') contactInput.placeholder = 'Ваш @username или телефон в Telegram';
        if (ch === 'WhatsApp') contactInput.placeholder = 'Номер телефона с WhatsApp';
        if (ch === 'Звонок / SMS') contactInput.placeholder = 'Ваш номер телефона для звонка';
      }
    });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const status = form.querySelector('.form-status');
    const data = new FormData(form);
    const name = data.get('name');
    const contact = data.get('contact');
    const channel = data.get('channel');
    const topic = data.get('topic') || 'Заявка с главной';
    const task = data.get('task') || 'Не указана';

     const BOT_TOKEN = '9054163574:AAGb4QUURjV5VwnDeN_R-i52je9rhczReb8';
    const CHAT_ID = '8498378032';

    const text = `🚀 Новая заявка DEV.STUDIO\n📌 Тема: ${topic}\n👤 Имя: ${name}\n💬 Ответить в: ${channel}\n📱 Контакт: ${contact}\n📝 Задача: ${task}`;

    if (BOT_TOKEN === 'ВСТАВЬ_ТОКЕН_БОТА') {
      status.textContent = 'Форма проверена! Осталось подключить токен бота.';
      return;
    }

    status.textContent = 'Отправка...';
    try {
      const url = 'https://api.tele' + 'gram.' + 'org/bot' + BOT_TOKEN + '/sendMessage';
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: CHAT_ID, text })
      });
      if (res.ok) {
        status.textContent = 'Заявка отправлена! Скоро свяжусь с вами.';
        form.reset();
      } else {
        status.textContent = 'Ошибка отправки. Напишите напрямую в Telegram.';
      }
    } catch {
      status.textContent = 'Нет сети. Напишите напрямую в Telegram.';
    }
  });
});

// 7. Лёгкая 3D-сцена без тормозов (Three.js)
(function init3D() {
  setTimeout(() => document.body.classList.add('loaded'), 800);

  const script = document.createElement('script');
  script.src = 'https://cdnjs.cloud' + 'flare.' + 'com/ajax/libs/three.js/r128/three.min.js';
  script.onload = () => {
    const canvas = document.getElementById('bg-3d');
    if (!canvas || !window.THREE) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 6.5;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(1);

    const group = new THREE.Group();
    const coreGeo = new THREE.OctahedronGeometry(1.0, 0);
    const coreMat = new THREE.MeshBasicMaterial({ color: 0x0b131e });
    const core = new THREE.Mesh(coreGeo, coreMat);
    core.add(new THREE.LineSegments(
      new THREE.EdgesGeometry(coreGeo),
      new THREE.LineBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.75 })
    ));

    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(1.55, 0.015, 12, 64),
      new THREE.MeshBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.4 })
    );
    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(1.9, 0.012, 12, 64),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.2 })
    );

    group.add(core, ring1, ring2);
    const updatePos = () => {
      if (window.innerWidth > 900) {
        group.position.set(1.85, 0.15, 0);
        group.scale.setScalar(1);
      } else {
        group.position.set(0.25, -0.4, -1.0);
        group.scale.setScalar(0.82);
      }
    };
    updatePos();
    scene.add(group);

    let scrollY = window.scrollY;
    window.addEventListener('scroll', () => { scrollY = window.scrollY; }, { passive: true });
    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      updatePos();
    });

    const startTime = performance.now();
    const animate = (now) => {
      requestAnimationFrame(animate);
      const elapsed = Math.min((now - startTime) / 800, 1);
      const ease = 1 - Math.pow(1 - elapsed, 3);

      core.scale.setScalar(0.15 + 0.85 * ease);
      ring1.scale.setScalar(2.2 - 1.2 * ease);
      ring2.scale.setScalar(2.5 - 1.5 * ease);

      core.rotation.y += 0.005;
      core.rotation.x += 0.0025;
      ring1.rotation.x = 1.1 + scrollY * 0.0018;
      ring1.rotation.y += 0.004;
      ring2.rotation.y = -0.8 - scrollY * 0.0014;
      ring2.rotation.x += 0.003;

      renderer.render(scene, camera);
    };
    requestAnimationFrame(animate);
  };
  document.head.appendChild(script);
})();
