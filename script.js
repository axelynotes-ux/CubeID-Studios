// Edit semua teks di sini: kunci: [English, Indonesia]
const TEXT = {
  title: ['CubeID Studios — Creativity Meets Technology', 'CubeID Studios — Kreativitas Bertemu Teknologi'],
  desc: ['An independent creative studio from Indonesia exploring Minecraft development, 3D modeling, digital experiences, and technology.', 'Studio kreatif independen dari Indonesia yang mengeksplorasi pengembangan Minecraft, 3D modeling, pengalaman digital, dan teknologi.'],
  home: ['Home', 'Beranda'],
  about: ['About', 'Tentang Kami'],
  projects: ['Projects', 'Proyek'],
  members: ['Members', 'Anggota'],
  contact: ['Contact', 'Kontak'],
  based: ['BASED IN INDONESIA 🇮🇩', 'BERASAL DARI INDONESIA 🇮🇩'],
  heroTitle: ['CREATIVITY MEETS TECHNOLOGY.', 'KREATIVITAS BERTEMU TEKNOLOGI.'],
  heroSub: ['An independent creative studio exploring Minecraft development, 3D modeling, digital experiences, and technology.', 'Studio kreatif independen yang mengeksplorasi pengembangan Minecraft, 3D modeling, pengalaman digital, dan teknologi.'],
  explore: ['Explore Projects', 'Jelajahi Proyek'],
  meet: ['Meet Our Team', 'Temui Tim Kami'],
  aboutTitle: ['More Than Just A Studio.', 'Lebih dari Sekadar Studio.'],
  about1: ['CubeID Studios started as StarNotes, a small creative identity built around experimentation, creativity, and development. As time passed, our vision evolved into something bigger.', 'CubeID Studios berawal dari StarNotes, identitas kreatif kecil yang tumbuh dari eksperimen, kreativitas, dan pengembangan. Seiring waktu, visi kami berkembang menjadi sesuatu yang lebih besar.'],
  about2: ['Now, we are CubeID Studios — a team of creators working together to build unique digital experiences, Minecraft projects, and creative experiments.', 'Kini kami adalah CubeID Studios — tim kreator yang bekerja bersama membangun pengalaman digital yang unik, proyek Minecraft, dan eksperimen kreatif.'],
  originText: ['An independent creative studio from Indonesia, building ideas through Minecraft development, 3D modeling, coding, and digital creativity.', 'Sebuah studio kreatif independen dari Indonesia yang mengembangkan berbagai ide melalui Minecraft development, 3D modeling, coding, dan kreativitas digital.'],
  believe: ['We believe every idea has the potential to become something extraordinary.', 'Kami percaya bahwa setiap ide memiliki potensi untuk menjadi sesuatu yang luar biasa.'],
  formerly: ['Formerly StarNotes', 'Sebelumnya StarNotes'],
  founded: ['Founded by AxelyNotes', 'Didirikan oleh AxelyNotes'],
  count: ['4 Team Members', '4 Anggota Tim'],
  type: ['Minecraft & Digital Creative Studio', 'Studio Kreatif Minecraft & Digital'],
  projTitle: ['Our Projects', 'Proyek Kami'],
  view: ['View Project', 'Lihat Proyek'],
  addTitle: ['Explore Our Minecraft Add-ons', 'Jelajahi Add-on Minecraft Kami'],
  addText: ['Discover our Minecraft add-ons, showcases, and creative projects on YouTube.', 'Temukan add-on Minecraft, showcase, dan proyek kreatif kami di YouTube.'],
  youtube: ['Visit our YouTube', 'Kunjungi YouTube Kami'],
  teamTitle: ['Meet The Creators.', 'Kenali Tim Kami.'],
  journey: ['Our Journey', 'Perjalanan Kami'],
  journeyText: ['From StarNotes to CubeID Studios. A new identity, a bigger vision, and a place where creativity meets technology.', 'Dari StarNotes ke CubeID Studios. Identitas baru, visi yang lebih besar, dan tempat kreativitas bertemu teknologi.'],
  t1: ['The Beginning — Our original identity.', 'Awal Mula — Identitas pertama kami.'],
  t2: ['The Evolution — A new name, a new vision, and a bigger creative journey.', 'Evolusi — Nama baru, visi baru, dan perjalanan kreatif yang lebih besar.'],
  cta: ['Let’s Create Something.', 'Mari Ciptakan Sesuatu.'],
  ctaText: ['Have an idea, collaboration, or project in mind? Let’s make something amazing together.', 'Punya ide, ajakan kolaborasi, atau proyek? Mari buat sesuatu yang luar biasa bersama.'],
  motto: ['“Built with creativity, powered by ideas.”', '“Dibangun dengan kreativitas, digerakkan oleh ide.”'],
  rights: ['© 2026 CubeID Studios. All rights reserved.', '© 2026 CubeID Studios. Hak cipta dilindungi.'],
  soon: ['More details are coming soon.', 'Detail selengkapnya segera hadir.'],
  close: ['Close', 'Tutup'],
  ideas: ['We build ideas into reality.', 'Kami mewujudkan ide menjadi nyata.'],
  vision: ['Vision', 'Visi'],
  visionText: ['A place where creativity meets technology and ideas can grow.', 'Tempat kreativitas bertemu teknologi dan ide bisa tumbuh.'],
  mission: ['Mission', 'Misi'],
  missionText: ['Work together to build unique digital experiences, Minecraft projects, and creative experiments.', 'Bekerja bersama membangun pengalaman digital yang unik, proyek Minecraft, dan eksperimen kreatif.'],
  philosophy: ['Philosophy', 'Filosofi'],
  focus: ['Development focus', 'Fokus pengembangan'],
  focusText: ['Add-ons, 3D modeling, coding, building, and editing.', 'Add-on, 3D modeling, coding, building, dan editing.'],
  all: ['All', 'Semua'],
  fMinecraft: ['Minecraft', 'Minecraft'],
  fWeb: ['Web & Digital', 'Web & Digital'],
  fLab: ['Experiments', 'Eksperimen'],
  open: ['Open link', 'Buka tautan'],
  theme: ['Switch theme', 'Ganti tema'],
  menu: ['Menu', 'Menu']
};

// Edit proyek di sini. url = link proyek; img = thumbnail lokal, mis. 'assets/project-1.png'
// group = filter (minecraft, web, lab); shape = susunan kubus thumbnail (xyz)
const YOUTUBE = 'https://www.youtube.com/@AxelyNotes';
const LATER = ['Details for this project will be added soon.', 'Detail proyek ini akan segera ditambahkan.'];
const PROJECTS = [
  { group: 'minecraft', shape: '000 100 010 001 200', cat: ['Minecraft Add-ons', 'Add-on Minecraft'], name: ['Add-on Showcase', 'Showcase Add-on'], desc: ['Add-ons and showcases on our YouTube channel.', 'Add-on dan showcase di channel YouTube kami.'], url: YOUTUBE, img: '' },
  { group: 'minecraft', shape: '000 100 200 010 001 101 002', cat: ['Minecraft 3D Modeling', 'Pemodelan 3D Minecraft'], name: ['3D Model Project', 'Proyek Model 3D'], desc: LATER, url: '', img: '' },
  { group: 'web', shape: '110 111 011 211 112', cat: ['Web Development', 'Pengembangan Web'], name: ['PoselyMC', 'PoselyMC'], desc: ['A simple, lightweight, beginner-friendly 3D Minecraft pose and face editor in the browser.', 'Editor pose dan wajah Minecraft 3D yang simpel, ringan, dan ramah pemula di browser.'], url: '', img: '' },
  { group: 'lab', shape: '000 200 020 111 002', cat: ['Creative Experiments', 'Eksperimen Kreatif'], name: ['Creative Experiment', 'Eksperimen Kreatif'], desc: LATER, url: '', img: '' },
  { group: 'minecraft', shape: '000 100 010 110 001 101 002', cat: ['Minecraft Building', 'Building Minecraft'], name: ['Build Project', 'Proyek Building'], desc: LATER, url: '', img: '' },
  { group: 'web', shape: '000 100 110 120 121', cat: ['Digital Projects', 'Proyek Digital'], name: ['Digital Project', 'Proyek Digital'], desc: LATER, url: '', img: '' }
];

const TEAM = [
  { name: 'AxelyNotes', role: ['Founder, Coding & 3D Modeling', 'Pendiri, Coding & 3D Modeling'], img: 'assets/1.png' },
  { name: 'Ranyasakti', role: ['Editing', 'Editing'], img: 'assets/2.png' },
  { name: 'Melzzy', role: ['Event Writer & Building', 'Penulis Event & Building'], img: 'assets/3.png' },
  { name: 'Mighty!?', role: ['Coding', 'Coding'], img: 'assets/4.png' }
];

const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const root = document.documentElement;
const dialog = $('#info');
let lang = 0; // 0 = EN (default), 1 = ID
let filter = 'all';
try { lang = localStorage.getItem('cubeid-lang') === 'id' ? 1 : 0; } catch (e) {}
function save(key, value) { try { localStorage.setItem(key, value); } catch (e) {} }

// Thumbnail: local image if set, otherwise an isometric cube composition
function thumb(p) {
  if (p.img) return `<img src="${p.img}" alt="${p.name[lang]}" loading="lazy">`;
  const cubes = p.shape.split(' ').map(c => [...c].map(Number))
    .sort((a, b) => a[0] + a[1] + a[2] - b[0] - b[1] - b[2])
    .map(([x, y, z]) => [(x - y) * 19, (x + y) * 11 - z * 22]);
  const mid = i => (Math.min(...cubes.map(c => c[i])) + Math.max(...cubes.map(c => c[i]))) / 2;
  const cube = ([x, y]) => `<g transform="translate(${x} ${y})"><path fill="#D8E9FA" d="M0-22 19-11 0 0-19-11z"/><path fill="#83B9EF" d="M-19-11 0 0V22L-19 11z"/><path fill="#263F60" d="M0 0 19-11V11L0 22z"/></g>`;
  return `<svg viewBox="${mid(0) - 104} ${mid(1) - 62} 208 124" aria-hidden="true">${cubes.map(cube).join('')}</svg>`;
}

function renderProjects() {
  $('#projectGrid').innerHTML = PROJECTS.map((p, i) => filter !== 'all' && p.group !== filter ? '' : `
    <article class="card">
      <div class="thumb">${thumb(p)}</div>
      <div class="body">
        <small>${p.cat[lang]}</small>
        <h3>${p.name[lang]}</h3>
        <p>${p.desc[lang]}</p>
        <button type="button" class="btn ghost" data-i="${i}">${TEXT.view[lang]}</button>
      </div>
    </article>`).join('');
}

function setLang(next) {
  lang = next;
  const code = lang ? 'id' : 'en';
  save('cubeid-lang', code);
  root.lang = code;
  document.title = TEXT.title[lang];
  $('meta[name="description"]').content = TEXT.desc[lang];
  $$('[data-t]').forEach(el => el.textContent = TEXT[el.dataset.t][lang]);
  $$('[data-label]').forEach(el => el.setAttribute('aria-label', TEXT[el.dataset.label][lang]));
  $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === code));
  renderProjects();
  $('#teamGrid').innerHTML = TEAM.map(m => `
    <article class="member">
      <div class="stage"><img src="${m.img}" alt="${m.name}" width="600" height="800" loading="lazy" decoding="async"></div>
      <h3>${m.name}</h3>
      <p>${m.role[lang]}</p>
    </article>`).join('');
}

$$('[data-lang]').forEach(b => b.onclick = () => setLang(b.dataset.lang === 'id' ? 1 : 0));

// Project filters and detail modal
$$('[data-f]').forEach(button => button.onclick = () => {
  filter = button.dataset.f;
  $$('[data-f]').forEach(other => other.setAttribute('aria-pressed', other === button));
  renderProjects();
});
$('#projectGrid').onclick = e => {
  const button = e.target.closest('[data-i]');
  if (!button) return;
  const p = PROJECTS[button.dataset.i];
  $('#mThumb').innerHTML = thumb(p);
  $('#mCat').textContent = p.cat[lang];
  $('#mName').textContent = p.name[lang];
  $('#mDesc').textContent = p.desc[lang];
  $('#mSoon').hidden = Boolean(p.url) || p.desc === LATER;
  $('#mLink').hidden = !p.url;
  if (p.url) $('#mLink').href = p.url;
  dialog.showModal();
};
dialog.onclick = e => { if (e.target === dialog) dialog.close(); };

// Mobile menu
const burger = $('.burger');
const menu = $('#menu');
function toggleMenu(open) {
  menu.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
}
burger.onclick = () => toggleMenu(!menu.classList.contains('open'));
menu.onclick = e => { if (e.target.closest('a')) toggleMenu(false); };
document.addEventListener('keydown', e => { if (e.key === 'Escape') toggleMenu(false); });

// Theme
function applyTheme(theme) {
  root.dataset.theme = theme;
  $('meta[name="theme-color"]').content = theme === 'light' ? '#F4F7FB' : '#080B10';
}
$('.theme').onclick = () => {
  const theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  applyTheme(theme);
  save('cubeid-theme', theme);
};
applyTheme(root.dataset.theme);

// Navbar glass and active section
const sections = ['home', 'about', 'projects', 'members', 'contact'].map(id => document.getElementById(id));
function onScroll() {
  $('.nav').classList.toggle('scrolled', scrollY > 10);
  let active = 'home';
  sections.forEach(s => { if (s.getBoundingClientRect().top < innerHeight * 0.4) active = s.id; });
  if (innerHeight + scrollY >= root.scrollHeight - 4) active = 'contact';
  $$('#menu a').forEach(a => {
    if (a.hash === '#' + active) a.setAttribute('aria-current', 'true');
    else a.removeAttribute('aria-current');
  });
}
addEventListener('scroll', onScroll, { passive: true });

// Scroll reveal
const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (!entry.isIntersecting) return;
  entry.target.classList.add('in');
  observer.unobserve(entry.target);
}), { rootMargin: '0px 0px -40px' });
$$('.reveal').forEach(el => observer.observe(el));

setLang(lang);
onScroll();
