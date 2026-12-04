// Accordion functionality
function closeNestedAccordions(scope = document) {
  scope.querySelectorAll('.nested-accordion.active').forEach(nestedAccordion => {
    nestedAccordion.classList.remove('active');
  });
}

document.querySelectorAll('.accordion-header').forEach(header => {
  header.addEventListener('click', () => {
    const accordion = header.parentElement;
    const isActive = accordion.classList.contains('active');

    document.querySelectorAll('.accordion.active').forEach(openAccordion => {
      if (openAccordion !== accordion) {
        closeNestedAccordions(openAccordion);
        openAccordion.classList.remove('active');
      }
    });

    if (isActive) {
      closeNestedAccordions(accordion);
      accordion.classList.remove('active');
      return;
    }

    accordion.classList.add('active');
  });
});

document.querySelectorAll('.nested-accordion-header').forEach(header => {
  header.addEventListener('click', (event) => {
    event.stopPropagation();

    const nestedAccordion = header.parentElement;
    const parentAccordionContent = nestedAccordion.closest('.accordion-content');
    const isActive = nestedAccordion.classList.contains('active');

    if (parentAccordionContent) {
      parentAccordionContent.querySelectorAll('.nested-accordion.active').forEach(openNested => {
        if (openNested !== nestedAccordion) {
          openNested.classList.remove('active');
        }
      });
    }

    nestedAccordion.classList.toggle('active', !isActive);
  });
});

document.addEventListener('click', (event) => {
  if (event.target.closest('.accordion')) {
    return;
  }

  closeNestedAccordions();
});

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let renderedScrollOffset = 0;
let parallaxFrame;

function animateParallax() {
  const targetScrollOffset = prefersReducedMotion.matches ? 0 : -window.scrollY * 0.12;
  renderedScrollOffset += (targetScrollOffset - renderedScrollOffset) * 0.08;

  document.documentElement.style.setProperty(
    '--background-parallax-offset',
    `${renderedScrollOffset.toFixed(2)}px`
  );

  if (Math.abs(targetScrollOffset - renderedScrollOffset) > 0.1) {
    parallaxFrame = requestAnimationFrame(animateParallax);
  } else {
    parallaxFrame = undefined;
  }
}

window.addEventListener('scroll', () => {
  if (!parallaxFrame) {
    parallaxFrame = requestAnimationFrame(animateParallax);
  }
}, { passive: true });

// EmailJS Configuration
if (typeof emailjs !== 'undefined') {
  emailjs.init('m5iXLobcxC0hDlfLd');
}

// Form submission handler
const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const submitBtn = this.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;

    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;

    if (typeof emailjs === 'undefined') {
      alert('Email service is currently unavailable. Please try again later.');
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
      return;
    }

    emailjs.sendForm('outlookMessageService', 'CVmessageNotification', this)
      .then(function() {
        alert('Thank you! Your message has been sent successfully.');
        contactForm.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
      }, function(error) {
        alert('Oops! Something went wrong. Please try again.\nError: ' + error.text);
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
      });
  });
}
