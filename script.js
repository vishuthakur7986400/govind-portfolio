const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
const navItems = document.querySelectorAll('.nav-links a');
const skillButtons = document.querySelectorAll('.skill-btn');

menuBtn.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navItems.forEach(item => {
  item.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

skillButtons.forEach(button => {
  button.addEventListener('click', () => {
    const panel = button.nextElementSibling;
    const isActive = button.classList.contains('active');

    skillButtons.forEach(btn => {
      btn.classList.remove('active');
      btn.nextElementSibling.classList.remove('active');
    });

    if (!isActive) {
      button.classList.add('active');
      panel.classList.add('active');
    }
  });
});

window.addEventListener('click', (event) => {
  if (!menuBtn.contains(event.target) && !navLinks.contains(event.target)) {
    navLinks.classList.remove('open');
  }
});
