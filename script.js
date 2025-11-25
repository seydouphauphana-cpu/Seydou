// --- MOT DE PASSE ---
const passwordPage = document.getElementById('password-page');
const mainContent = document.getElementById('main-content');
const loginBtn = document.getElementById('login-btn');
const passwordInput = document.getElementById('password-input');
const errorMsg = document.getElementById('error-msg');

loginBtn.addEventListener('click', () => {
  if (passwordInput.value.trim() === "MADOU BODOUIN") {
    passwordPage.style.display = "none";
    mainContent.style.display = "block";
  } else {
    errorMsg.textContent = "Mot de passe incorrect ❌";
  }
});

// --- MODE SOMBRE ---
const toggleBtn = document.getElementById('mode-toggle');
toggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  toggleBtn.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
});

// --- ANIMATION D’APPARITION ---
const faders = document.querySelectorAll('.fade-in');
const appearOptions = { threshold: 0.3 };

const appearOnScroll = new IntersectionObserver(function(entries, observer) {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    observer.unobserve(entry.target);
  });
}, appearOptions);

faders.forEach(fader => appearOnScroll.observe(fader));

// --- FORMULAIRE CONTACT ---
const form = document.getElementById('contact-form');
const msgConfirm = document.getElementById('msg-confirm');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  msgConfirm.textContent = "✅ Message envoyé avec succès (simulation)";
  form.reset();
});

// --- AJOUTER CONTENU ---
const addContentForm = document.getElementById('add-content-form');
const addContentMsg = document.getElementById('add-content-msg');
const photosGrid = document.querySelector('#photos .grid');
const videosGrid = document.querySelector('#videos .grid');
const textInput = document.getElementById('text-input');
const photoInput = document.getElementById('photo-input');
const videoInput = document.getElementById('video-input');

addContentForm.addEventListener('submit', (e) => {
  e.preventDefault();

  let added = false;

  // Add text
  if (textInput.value.trim() !== '') {
    const p = document.createElement('p');
    p.textContent = textInput.value.trim();
    p.style.marginTop = '15px';
    p.style.backgroundColor = 'var(--card)';
    p.style.padding = '10px';
    p.style.borderRadius = '8px';
    p.style.boxShadow = '0 4px 10px rgba(0,0,0,0.15)';
    const introSection = document.getElementById('intro');
    introSection.appendChild(p);
    textInput.value = '';
    added = true;
  }

  // Add photo
  if (photoInput.files.length > 0) {
    const file = photoInput.files[0];
    const reader = new FileReader();
    reader.onload = function(event) {
      const img = document.createElement('img');
      img.src = event.target.result;
      img.alt = "Photo ajoutée";
      photosGrid.appendChild(img);
    };
    reader.readAsDataURL(file);
    photoInput.value = '';
    added = true;
  }

  // Add video
  if (videoInput.files.length > 0) {
    const file = videoInput.files[0];
    const reader = new FileReader();
    reader.onload = function(event) {
      const video = document.createElement('video');
      video.src = event.target.result;
      video.controls = true;
      videosGrid.appendChild(video);
    };
    reader.readAsDataURL(file);
    videoInput.value = '';
    added = true;
  }

  if (added) {
    addContentMsg.textContent = "✅ Contenu ajouté avec succès !";
    setTimeout(() => addContentMsg.textContent = '', 4000);
  } else {
    addContentMsg.textContent = "⚠️ Veuillez ajouter du texte, une photo ou une vidéo.";
  }
});
