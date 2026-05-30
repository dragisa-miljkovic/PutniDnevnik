const toggleMenu = () => {
  document.querySelector('.backdrop').classList.toggle('active');
  document.body.classList.toggle('noscroll');
};

const closeMenu = () => {
  document.querySelector('.backdrop').classList.remove('active');
  document.body.classList.remove('noscroll');
};

const toggleDarkMode = () => {
  document.body.classList.toggle('dark');
  if (document.body.classList.contains('dark')) {
    localStorage.setItem('theme', 'dark');
  } else {
    localStorage.removeItem('theme');
  }
};

const showToast = (message) => {
  const toast = document.createElement('div');
  toast.classList.add('toast-wrapper');
  const content = document.createElement('div');
  content.classList.add('toast');
  content.textContent = message;
  toast.appendChild(content);
  document.body.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 2000);
};

const copyToClipboard = (value) => {
  navigator.clipboard.writeText(value);
  showToast('Copied to clipboard');
};

const copyCodeToClipboard = (id) => {
  const value = document.getElementById(id).innerText;
  copyToClipboard(value);
};

const goToNextSlide = () => {
  const container = document.querySelector('.scroll-container');
  const slides = container.querySelectorAll('section');
  const currentY = container.scrollTop;
  for (let i = 0; i < slides.length; i++) {
    const slideY = slides[i].offsetTop;
    if (slideY > currentY + 10) {
      container.scrollTo(0, slideY);
      return;
    }
  }
};

const goToPreviousSlide = () => {
  const container = document.querySelector('.scroll-container');
  const slides = container.querySelectorAll('section');
  const currentY = container.scrollTop;
  for (let i = slides.length - 1; i >= 0; i--) {
    const slideY = slides[i].offsetTop;
    if (slideY < currentY) {
      container.scrollTo(0, slideY);
      return;
    }
  }
};

const onPrint = () => {
  window.print();
};

document.addEventListener('DOMContentLoaded', () => {
  document.body.addEventListener('keydown', (event) => {
    switch (event.key) {
      case 'ArrowRight':
      case ' ':
        event.preventDefault();
        goToNextSlide();
        break;
      case 'ArrowLeft':
        event.preventDefault();
        goToPreviousSlide();
        break;
    }
  });

  const isDarkMode = localStorage.getItem('theme') === 'dark';
  if (isDarkMode) {
    toggleDarkMode();
  }
});
