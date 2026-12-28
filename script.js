// Edit semua teks di sini: kunci: [English, Indonesia]
const TEXT = {
  title: ['CubeID Studios — Creative Studio from Indonesia', 'CubeID Studios — Studio Kreatif dari Indonesia'],
  desc: ['CubeID Studios, formerly StarNotes, is an independent creative studio from Indonesia.', 'CubeID Studios, sebelumnya StarNotes, adalah studio kreatif independen dari Indonesia.'],
  home: ['Home', 'Beranda'],
  about: ['About', 'Tentang Kami'],
  projects: ['Projects', 'Proyek'],
  members: ['Members', 'Anggota'],
  contact: ['Contact', 'Kontak'],
  based: ['BASED IN INDONESIA 🇮🇩', 'BERASAL DARI INDONESIA 🇮🇩'],
  heroTitle: ['WE BUILD IDEAS INTO REALITY.', 'KAMI MEWUJUDKAN IDE MENJADI NYATA.'],
  heroSub: ['Welcome to CubeID Studios — formerly known as StarNotes. A creative studio focused on Minecraft development, technology, and digital creativity.', 'Selamat datang di CubeID Studios — sebelumnya dikenal sebagai StarNotes. Studio kreatif yang berfokus pada pengembangan Minecraft, teknologi, dan kreativitas digital.'],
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
  close: ['Close', 'Tutup']
};

// Edit proyek di sini. url = link proyek; img = thumbnail lokal, mis. 'assets/project-1.png'
const YOUTUBE = 'https://www.youtube.com/@AxelyNotes';
const LATER = ['Details for this project will be added soon.', 'Detail proyek ini akan segera ditambahkan.'];
const PROJECTS = [
  { cat: ['Minecraft Add-ons', 'Add-on Minecraft'], name: ['Add-on Showcase', 'Showcase Add-on'], desc: ['Add-ons and showcases on our YouTube channel.', 'Add-on dan showcase di channel YouTube kami.'], url: YOUTUBE, img: '' },
  { cat: ['Minecraft 3D Modeling', 'Pemodelan 3D Minecraft'], name: ['3D Model Project', 'Proyek Model 3D'], desc: LATER, url: '', img: '' },
  { cat: ['Web Development', 'Pengembangan Web'], name: ['PoselyMC', 'PoselyMC'], desc: ['A simple, lightweight, beginner-friendly 3D Minecraft pose and face editor in the browser.', 'Editor pose dan wajah Minecraft 3D yang simpel, ringan, dan ramah pemula di browser.'], url: '', img: '' },
  { cat: ['Creative Experiments', 'Eksperimen Kreatif'], name: ['Creative Experiment', 'Eksperimen Kreatif'], desc: LATER, url: '', img: '' },
  { cat: ['Minecraft Building', 'Building Minecraft'], name: ['Build Project', 'Proyek Building'], desc: LATER, url: '', img: '' },
  { cat: ['Digital Projects', 'Proyek Digital'], name: ['Digital Project', 'Proyek Digital'], desc: LATER, url: '', img: '' }
];

const TEAM = [
  { name: 'AxelyNotes', role: ['Founder, Coding & 3D Modeling', 'Pendiri, Coding & 3D Modeling'], img: 'assets/1.png' },
  { name: 'Ranyasakti', role: ['Editing', 'Editing'], img: 'assets/2.png' },
  { name: 'Melzzy', role: ['Event Writer & Building', 'Penulis Event & Building'], img: 'assets/3.png' },
  { name: 'Mighty!?', role: ['Coding', 'Coding'], img: 'assets/4.png' }
];

const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
let lang = 0; // 0 = EN (default), 1 = ID
try { lang = localStorage.getItem('cubeid-lang') === 'id' ? 1 : 0; } catch (e) {}

function setLang(next) {
  lang = next;
  const code = lang ? 'id' : 'en';
  try { localStorage.setItem('cubeid-lang', code); } catch (e) {}
  document.documentElement.lang = code;
  document.title = TEXT.title[lang];
  $('meta[name="description"]').content = TEXT.desc[lang];
  $$('[data-t]').forEach(el => el.textContent = TEXT[el.dataset.t][lang]);
  $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === code));

  $('#projectGrid').innerHTML = PROJECTS.map((p, i) => `
    <article class="card">
      <div class="thumb">${p.img ? `<img src="${p.img}" alt="${p.name[lang]}" loading="lazy">` : '<b></b>'}</div>
      <div class="body">
        <small>${p.cat[lang]}</small>
        <h3>${p.name[lang]}</h3>
        <p>${p.desc[lang]}</p>
        ${p.url
          ? `<a class="btn" href="${p.url}" target="_blank" rel="noopener">${TEXT.view[lang]}</a>`
          : `<button type="button" class="btn" data-i="${i}">${TEXT.view[lang]}</button>`}
      </div>
    </article>`).join('');

  $('#teamGrid').innerHTML = TEAM.map(m => `
    <article class="member">
      <img src="${m.img}" alt="${m.name}">
      <h3>${m.name}</h3>
      <p>${m.role[lang]}</p>
    </article>`).join('');
}

$$('[data-lang]').forEach(b => b.onclick = () => setLang(b.dataset.lang === 'id' ? 1 : 0));

$('#projectGrid').onclick = e => {
  const button = e.target.closest('[data-i]');
  if (!button) return;
  const project = PROJECTS[button.dataset.i];
  $('#info h3').textContent = project.name[lang];
  $('#info p').textContent = project.desc[lang];
  $('#info').showModal();
};

const burger = $('.burger');
const menu = $('#menu');
function toggleMenu(open) {
  menu.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
}
burger.onclick = () => toggleMenu(!menu.classList.contains('open'));
menu.onclick = e => { if (e.target.closest('a')) toggleMenu(false); };
document.addEventListener('keydown', e => { if (e.key === 'Escape') toggleMenu(false); });

setLang(lang);
