// ===== ANIMATIONS JAVASCRIPT =====

// ===== AOS (Animate On Scroll) SETUP =====
function initializeAOS() {
  // Simple AOS implementation since we're not using external library
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('aos-animate');
      }
    });
  }, observerOptions);
  
  // Observe all elements with data-aos attribute
  document.querySelectorAll('[data-aos]').forEach(element => {
    observer.observe(element);
  });
}

// ===== SCROLL ANIMATIONS =====
function initializeScrollAnimations() {
  window.addEventListener('scroll', throttle(handleScrollAnimations, 16));
}

function handleScrollAnimations() {
  const scrolled = window.pageYOffset;
  const rate = scrolled * -0.5;
  
  // Parallax effect for hero background
  const heroBackground = document.querySelector('.hero-background');
  if (heroBackground) {
    heroBackground.style.transform = `translateY(${rate}px)`;
  }
  
  // Animate floating elements based on scroll
  animateFloatingElements(scrolled);
  
  // Update progress bars if visible
  updateProgressBars();
}

function animateFloatingElements(scrolled) {
  const floatingElements = document.querySelectorAll('.floating-heart, .floating-shield, .floating-stethoscope');
  
  floatingElements.forEach((element, index) => {
    const speed = 0.5 + (index * 0.1);
    const yPos = Math.sin(scrolled * 0.01 + index) * 20;
    const rotation = scrolled * speed * 0.1;
    
    element.style.transform = `translateY(${yPos}px) rotate(${rotation}deg)`;
  });
}

// ===== INTERSECTION OBSERVER ANIMATIONS =====
function initializeIntersectionAnimations() {
  const animatedElements = document.querySelectorAll('.feature-card, .servico-card, .medica-card, .step');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('animate-in');
        }, index * 100);
        
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.2
  });
  
  animatedElements.forEach(element => {
    observer.observe(element);
  });
}

// ===== COUNTER ANIMATIONS =====
function initializeCounterAnimations() {
  const counters = document.querySelectorAll('.stat-number');
  
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  });
  
  counters.forEach(counter => {
    counterObserver.observe(counter);
  });
}

function animateCounter(element) {
  const target = parseInt(element.textContent.replace(/\D/g, ''));
  const duration = 2000;
  const steps = 60;
  const increment = target / steps;
  const stepDuration = duration / steps;
  
  let current = 0;
  let step = 0;
  
  const timer = setInterval(() => {
    current += increment;
    step++;
    
    if (step >= steps) {
      current = target;
      clearInterval(timer);
    }
    
    // Format the number based on original content
    let displayValue = Math.floor(current);
    if (element.textContent.includes('+')) {
      displayValue += '+';
    }
    if (element.textContent.includes('%')) {
      displayValue += '%';
    }
    
    element.textContent = displayValue;
  }, stepDuration);
}

// ===== PROGRESS BAR ANIMATIONS =====
function updateProgressBars() {
  const progressBars = document.querySelectorAll('.progress-fill');
  
  progressBars.forEach(bar => {
    const container = bar.closest('.progress-bar');
    if (!container) return;
    
    const rect = container.getBoundingClientRect();
    const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
    
    if (isVisible && !bar.classList.contains('animated')) {
      const percentage = bar.getAttribute('data-percentage') || '75';
      bar.style.width = percentage + '%';
      bar.classList.add('animated');
    }
  });
}

// ===== BUTTON ANIMATIONS =====
function initializeButtonAnimations() {
  const buttons = document.querySelectorAll('.btn');
  
  buttons.forEach(button => {
    // Add ripple effect
    button.addEventListener('click', createRippleEffect);
    
    // Add hover sound effect (optional)
    button.addEventListener('mouseenter', () => {
      if (!button.disabled && !button.classList.contains('btn-loading')) {
        button.style.transform = 'translateY(-2px)';
      }
    });
    
    button.addEventListener('mouseleave', () => {
      if (!button.disabled && !button.classList.contains('btn-loading')) {
        button.style.transform = '';
      }
    });
  });
}

function createRippleEffect(e) {
  const button = e.currentTarget;
  const circle = document.createElement('span');
  const diameter = Math.max(button.clientWidth, button.clientHeight);
  const radius = diameter / 2;
  
  const rect = button.getBoundingClientRect();
  circle.style.width = circle.style.height = `${diameter}px`;
  circle.style.left = `${e.clientX - rect.left - radius}px`;
  circle.style.top = `${e.clientY - rect.top - radius}px`;
  circle.classList.add('ripple');
  
  const existingRipple = button.querySelector('.ripple');
  if (existingRipple) {
    existingRipple.remove();
  }
  
  button.appendChild(circle);
  
  setTimeout(() => {
    circle.remove();
  }, 600);
}

// ===== CARD ANIMATIONS =====
function initializeCardAnimations() {
  const cards = document.querySelectorAll('.feature-card, .servico-card, .medica-card');
  
  cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-8px) scale(1.02)';
      card.style.transition = 'all 0.3s ease';
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

// ===== TYPING ANIMATION =====
function initializeTypingAnimation() {
  const typingElements = document.querySelectorAll('.typewriter');
  
  typingElements.forEach(element => {
    const text = element.textContent;
    element.textContent = '';
    element.classList.add('typing');
    
    let i = 0;
    const typeTimer = setInterval(() => {
      element.textContent += text.charAt(i);
      i++;
      
      if (i >= text.length) {
        clearInterval(typeTimer);
        element.classList.remove('typing');
      }
    }, 100);
  });
}

// ===== SCROLL REVEAL ANIMATION =====
function initializeScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15
  });
  
  revealElements.forEach(element => {
    revealObserver.observe(element);
  });
}

// ===== LOADING ANIMATIONS =====
function showLoadingAnimation(element) {
  const originalContent = element.innerHTML;
  element.innerHTML = `
    <div class="loading-spinner">
      <div class="spinner"></div>
      <span>Carregando...</span>
    </div>
  `;
  element.disabled = true;
  
  return {
    stop: () => {
      element.innerHTML = originalContent;
      element.disabled = false;
    }
  };
}

function showFormLoadingState(form) {
  const submitButton = form.querySelector('button[type="submit"]');
  if (submitButton) {
    submitButton.classList.add('btn-loading');
    submitButton.disabled = true;
  }
  
  const inputs = form.querySelectorAll('input, select, textarea');
  inputs.forEach(input => {
    input.disabled = true;
  });
  
  return {
    stop: () => {
      if (submitButton) {
        submitButton.classList.remove('btn-loading');
        submitButton.disabled = false;
      }
      inputs.forEach(input => {
        input.disabled = false;
      });
    }
  };
}

// ===== MORPHING ANIMATIONS =====
function initializeMorphingShapes() {
  const morphingElements = document.querySelectorAll('.morphing-shape');
  
  morphingElements.forEach(element => {
    let animationId;
    let startTime;
    
    function animate(currentTime) {
      if (!startTime) startTime = currentTime;
      const elapsed = currentTime - startTime;
      
      const progress = (elapsed % 8000) / 8000; // 8 second cycle
      const morphValue = Math.sin(progress * Math.PI * 2) * 20 + 50;
      
      element.style.borderRadius = `${morphValue}% ${100 - morphValue}% ${morphValue}% ${100 - morphValue}%`;
      
      animationId = requestAnimationFrame(animate);
    }
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animationId = requestAnimationFrame(animate);
        } else {
          cancelAnimationFrame(animationId);
        }
      });
    });
    
    observer.observe(element);
  });
}

// ===== PARALLAX EFFECTS =====
function initializeParallaxEffects() {
  const parallaxElements = document.querySelectorAll('.parallax');
  
  window.addEventListener('scroll', throttle(() => {
    const scrolled = window.pageYOffset;
    
    parallaxElements.forEach(element => {
      const speed = element.getAttribute('data-speed') || 0.5;
      const yPos = -(scrolled * speed);
      element.style.transform = `translateY(${yPos}px)`;
    });
  }, 16));
}

// ===== STAGGERED ANIMATIONS =====
function initializeStaggeredAnimations() {
  const staggerGroups = document.querySelectorAll('.stagger-animation');
  
  const staggerObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const children = entry.target.children;
        
        Array.from(children).forEach((child, index) => {
          child.style.setProperty('--animation-order', index);
          child.classList.add('stagger-animate');
        });
        
        staggerObserver.unobserve(entry.target);
      }
    });
  });
  
  staggerGroups.forEach(group => {
    staggerObserver.observe(group);
  });
}

// ===== HOVER EFFECTS =====
function initializeHoverEffects() {
  const hoverElements = document.querySelectorAll('.hover-lift, .hover-scale, .hover-rotate');
  
  hoverElements.forEach(element => {
    element.addEventListener('mouseenter', (e) => {
      if (element.classList.contains('hover-lift')) {
        element.style.transform = 'translateY(-8px)';
        element.style.boxShadow = 'var(--shadow-xl)';
      }
      
      if (element.classList.contains('hover-scale')) {
        element.style.transform = 'scale(1.05)';
      }
      
      if (element.classList.contains('hover-rotate')) {
        element.style.transform = 'rotate(5deg)';
      }
    });
    
    element.addEventListener('mouseleave', (e) => {
      element.style.transform = '';
      element.style.boxShadow = '';
    });
  });
}

// ===== PERFORMANCE OPTIMIZATION =====
function optimizeAnimations() {
  // Use transform and opacity for better performance
  const animatedElements = document.querySelectorAll('[data-aos], .animate-on-scroll');
  
  animatedElements.forEach(element => {
    element.style.willChange = 'transform, opacity';
  });
  
  // Remove will-change after animation
  document.addEventListener('animationend', (e) => {
    if (e.target.style.willChange) {
      e.target.style.willChange = 'auto';
    }
  });
}

// ===== REDUCED MOTION SUPPORT =====
function handleReducedMotion() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  
  if (prefersReducedMotion.matches) {
    // Disable animations for users who prefer reduced motion
    document.body.classList.add('reduce-motion');
    
    const style = document.createElement('style');
    style.textContent = `
      .reduce-motion *,
      .reduce-motion *::before,
      .reduce-motion *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
      }
      
      .reduce-motion .parallax {
        transform: none !important;
      }
      
      .reduce-motion .hover-lift:hover,
      .reduce-motion .hover-scale:hover,
      .reduce-motion .hover-rotate:hover {
        transform: none !important;
      }
    `;
    
    document.head.appendChild(style);
  }
}

// ===== INITIALIZATION =====
function initializeAnimations() {
  // Check for reduced motion preference first
  handleReducedMotion();
  
  // Initialize all animation systems
  initializeAOS();
  initializeScrollAnimations();
  initializeIntersectionAnimations();
  initializeCounterAnimations();
  initializeButtonAnimations();
  initializeCardAnimations();
  initializeScrollReveal();
  initializeMorphingShapes();
  initializeParallaxEffects();
  initializeStaggeredAnimations();
  initializeHoverEffects();
  optimizeAnimations();
  
  console.log('Animations initialized ✨');
}

// ===== UTILITY FUNCTIONS =====
function easeInOutQuart(t) {
  return t < 0.5 ? 8 * t * t * t * t : 1 - 8 * (--t) * t * t * t;
}

function easeOutBounce(t) {
  const n1 = 7.5625;
  const d1 = 2.75;
  
  if (t < 1 / d1) {
    return n1 * t * t;
  } else if (t < 2 / d1) {
    return n1 * (t -= 1.5 / d1) * t + 0.75;
  } else if (t < 2.5 / d1) {
    return n1 * (t -= 2.25 / d1) * t + 0.9375;
  } else {
    return n1 * (t -= 2.625 / d1) * t + 0.984375;
  }
}

function animateValue(obj, start, end, duration, easing = easeInOutQuart) {
  let startTimestamp = null;
  
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    const easedProgress = easing(progress);
    const currentValue = start + (end - start) * easedProgress;
    
    if (typeof obj === 'function') {
      obj(currentValue);
    } else if (obj.style) {
      obj.style.transform = `translateX(${currentValue}px)`;
    }
    
    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };
  
  window.requestAnimationFrame(step);
}

// ===== CSS ANIMATION STYLES =====
const animationStyles = document.createElement('style');
animationStyles.textContent = `
  .ripple {
    position: absolute;
    border-radius: 50%;
    transform: scale(0);
    animation: rippleAnimation 0.6s linear;
    background-color: rgba(255, 255, 255, 0.3);
    pointer-events: none;
  }
  
  @keyframes rippleAnimation {
    to {
      transform: scale(4);
      opacity: 0;
    }
  }
  
  .loading-spinner {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
  }
  
  .animate-in {
    opacity: 1 !important;
    transform: translateY(0) !important;
    transition: all 0.6s ease-out;
  }
  
  .stagger-animate {
    animation: staggerFadeIn 0.8s ease-out forwards;
    animation-delay: calc(var(--animation-order, 0) * 0.1s);
  }
  
  @keyframes staggerFadeIn {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  .reveal {
    opacity: 0;
    transform: translateY(50px);
    transition: all 0.6s ease-out;
  }
  
  .reveal.revealed {
    opacity: 1;
    transform: translateY(0);
  }
  
  .typing {
    border-right: 3px solid var(--primary-color);
    animation: blink 1s step-end infinite;
  }
  
  @keyframes blink {
    0%, 50% { border-color: var(--primary-color); }
    51%, 100% { border-color: transparent; }
  }
`;

document.head.appendChild(animationStyles);

// ===== GLOBAL EXPORTS =====
window.AnimationManager = {
  initializeAnimations,
  showLoadingAnimation,
  showFormLoadingState,
  animateValue,
  easeInOutQuart,
  easeOutBounce
};

// Auto-initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeAnimations);
} else {
  initializeAnimations();
}
