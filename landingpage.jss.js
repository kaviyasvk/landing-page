// Smooth scroll when clicking internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// Add hover animation for buttons
const buttons = document.querySelectorAll('button, .register-btn');
buttons.forEach(button => {
  button.addEventListener('mouseenter', () => {
    button.style.transform = 'scale(1.05)';
    button.style.transition = 'transform 0.2s ease';
  });
  button.addEventListener('mouseleave', () => {
    button.style.transform = 'scale(1)';
  });
});

// Optional: Reveal sections smoothly on scroll
const sections = document.querySelectorAll('section');
const revealSection = () => {
  const triggerBottom = window.innerHeight * 0.85;

  sections.forEach(section => {
    const sectionTop = section.getBoundingClientRect().top;
    if (sectionTop < triggerBottom) {
      section.classList.add('show');
    }
  });
};

window.addEventListener('scroll', revealSection);
revealSection(); // initial call

// Register button alert
const registerBtns = document.querySelectorAll('.register-btn');
registerBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    alert('Thank you for your interest! Redirecting to registration page...');
    window.location.href = '#register'; // Change this link to your form URL
  });
});

// When "Register for the Webinar" is clicked
document.getElementById("registerBtn").addEventListener("click", function() {
  const popup = document.getElementById("popupSection");
  popup.classList.add("active");
  popup.scrollIntoView({ behavior: "smooth" });
});

// When "Close" is clicked
document.getElementById("closePopup").addEventListener("click", function() {
  const popup = document.getElementById("popupSection");
  popup.classList.remove("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
});
