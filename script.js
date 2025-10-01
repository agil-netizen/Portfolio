// Theme persistence
(function themeInit() {
  const stored = localStorage.getItem('theme');
  if (stored === 'light' || stored === 'dark') {
    document.documentElement.setAttribute('data-theme', stored);
  }
})();

document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const themeBtn = document.getElementById('theme-toggle');
  themeBtn?.addEventListener('click', () => {
    const html = document.documentElement;
    const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    themeBtn.querySelector('.theme-icon').textContent = next === 'dark' ? '🌙' : '☀️';
  });

  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  navToggle?.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    navMenu?.classList.toggle('is-open');
  });

  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        navMenu?.classList.remove('is-open');
        navToggle?.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // Back to top
  document.querySelector('.back-to-top')?.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Projects data (3 items)
  const projects = [
    { id: 1, title: 'Web Belajar Aksara Bali', desc: 'Situs edukasi interaktif untuk belajar aksara Bali: materi, kuis, dan latihan menulis.' , url: '', repo: 'https://github.com/Iputukrisnapramana/aksara-cnn-nodejs-main', thumb: 'aksara bali.jpg' },
    { id: 2, title: 'Distro OS EduTech', desc: 'Distribusi Linux ringan untuk pendidikan dengan aplikasi belajar dan coding bawaan.', url: 'https://drive.google.com/drive/folders/1xEBhnHSvFTdDPteNOlPbM98SVs50s7nr?usp=sharing', thumb: 'edutech.jpg'},
    { id: 3, title: 'Nextcloud Server', desc: 'Membangun server Nextcloud untuk sinkronisasi file, kalender, dan kolaborasi.', url: 'https://agilvendra.site/', thumb: 'nextcloud.jpg' },
  ];

  const grid = document.getElementById('project-grid');

  function render() {
    if (!grid) return;
    grid.innerHTML = projects.map(toCard).join('');
  }

  function toCard(p) {
    return `
      <article class="project-card">
        <div class="project-thumb">${p.thumb ? `<img src="${p.thumb}" alt="Thumbnail ${p.title}" />` : ''}</div>
        <div class="project-body">
          <h3 class="project-title">${p.title}</h3>
          <p>${p.desc}</p>
        </div>
        <div class="project-actions">
          ${p.repo ? `<a class=\"btn\" href=\"${p.repo}\" target=\"_blank\" rel=\"noreferrer noopener\">Repository</a>` : ''}
          <a class="btn btn-primary" href="${p.url}" target="_blank" rel="noreferrer noopener">Demo</a>
        </div>
      </article>
    `;
  }

  render();

  // Contact form fake submit
  const form = document.querySelector('.contact-form');
  const statusEl = document.getElementById('form-status');
  form?.addEventListener('submit', () => {
    statusEl.textContent = 'Mengirim...';
    setTimeout(() => {
      statusEl.textContent = 'Terima kasih! Pesan Anda sudah kami terima.';
      statusEl.style.color = 'var(--ok)';
      form.reset();
    }, 900);
  });
});



