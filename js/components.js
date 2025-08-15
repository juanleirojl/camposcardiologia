// ===== COMPONENTS JAVASCRIPT =====

// ===== DEPOIMENTOS SLIDER =====
let depoimentosData = [
  {
    id: 0,
    name: "Maria Silva",
    age: "65 anos",
    location: "São Paulo",
    rating: 5,
    text: "Excelente atendimento! A Dra. Rosângela é muito atenciosa e experiente. Consegui fazer minha consulta de casa com total segurança e comodidade.",
    image: "./assets/images/patient-1.jpg"
  },
  {
    id: 1,
    name: "João Santos",
    age: "42 anos",
    location: "Rio de Janeiro",
    rating: 5,
    text: "A Dra. Antonina me ajudou muito com orientações sobre estilo de vida saudável. Perdi 15kg seguindo suas recomendações. Muito profissional!",
    image: "./assets/images/patient-2.jpg"
  },
  {
    id: 2,
    name: "Ana Costa",
    age: "38 anos",
    location: "Belo Horizonte",
    rating: 5,
    text: "Atendimento humanizado e de qualidade. As consultas online são muito práticas e o acompanhamento é excepcional. Recomendo!",
    image: "./assets/images/patient-3.jpg"
  }
];

function initializeDepoimentos() {
  const slider = document.getElementById('depoimentosSlider');
  if (!slider) return;
  
  // Auto-rotate depoimentos
  setInterval(() => {
    nextDepoimento();
  }, 8000);
  
  // Initialize first depoimento
  showDepoimento(0);
}

function showDepoimento(index) {
  const cards = document.querySelectorAll('.depoimento-card');
  const dots = document.querySelectorAll('.nav-dots .dot');
  
  // Hide all cards
  cards.forEach(card => card.classList.remove('active'));
  
  // Show current card
  if (cards[index]) {
    cards[index].classList.add('active');
  }
  
  // Update dots
  dots.forEach(dot => dot.classList.remove('active'));
  if (dots[index]) {
    dots[index].classList.add('active');
  }
  
  currentDepoimento = index;
}

function nextDepoimento() {
  const nextIndex = (currentDepoimento + 1) % depoimentosData.length;
  showDepoimento(nextIndex);
}

function prevDepoimento() {
  const prevIndex = currentDepoimento === 0 ? depoimentosData.length - 1 : currentDepoimento - 1;
  showDepoimento(prevIndex);
}

function currentDepoimento(index) {
  showDepoimento(index);
}

// ===== FAQ FUNCTIONALITY =====
function initializeFAQ() {
  const faqItems = document.querySelectorAll('.faq-item');
  
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (question) {
      question.addEventListener('click', () => toggleFAQ(question));
    }
  });
}

function toggleFAQ(questionElement) {
  const faqItem = questionElement.closest('.faq-item');
  const answer = faqItem.querySelector('.faq-answer');
  
  // Close other FAQ items
  document.querySelectorAll('.faq-item').forEach(item => {
    if (item !== faqItem) {
      item.classList.remove('active');
    }
  });
  
  // Toggle current item
  faqItem.classList.toggle('active');
  
  // Animate answer height
  if (faqItem.classList.contains('active')) {
    answer.style.maxHeight = answer.scrollHeight + 'px';
  } else {
    answer.style.maxHeight = '0';
  }
}

// ===== MODAL FUNCTIONALITY =====
function showSuccessModal(appointmentData) {
  const modal = document.getElementById('successModal');
  const appointmentDetails = document.getElementById('appointmentDetails');
  
  if (modal && appointmentDetails) {
    // Populate appointment details
    const medicaName = appointmentData.medica === 'rosangela' ? 'Dra. Rosângela Campos' : 'Dra. Antonina Campos';
    const formattedDate = formatDate(appointmentData.dataConsulta);
    
    appointmentDetails.innerHTML = `
      <div class="appointment-summary">
        <div class="summary-item">
          <strong>Paciente:</strong> ${appointmentData.nome}
        </div>
        <div class="summary-item">
          <strong>Médica:</strong> ${medicaName}
        </div>
        <div class="summary-item">
          <strong>Especialidade:</strong> ${getSpecialtyName(appointmentData.especialidade)}
        </div>
        <div class="summary-item">
          <strong>Data:</strong> ${formattedDate}
        </div>
        <div class="summary-item">
          <strong>Horário:</strong> ${appointmentData.horarioConsulta}
        </div>
        <div class="summary-item">
          <strong>E-mail:</strong> ${appointmentData.email}
        </div>
      </div>
    `;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

function getSpecialtyName(specialtyValue) {
  const specialties = {
    cardiologia: 'Cardiologia Geral',
    prevencao: 'Prevenção Cardiovascular',
    familia: 'Medicina Familiar',
    peso: 'Controle de Peso',
    lifestyle: 'Estilo de Vida',
    checkup: 'Check-up Preventivo'
  };
  
  return specialties[specialtyValue] || specialtyValue;
}

// ===== NEWSLETTER FORM =====
function initializeNewsletterForm() {
  const newsletterForm = document.querySelector('.newsletter-form');
  
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', handleNewsletterSubmit);
  }
}

function handleNewsletterSubmit(e) {
  e.preventDefault();
  
  const emailInput = e.target.querySelector('input[type="email"]');
  const submitButton = e.target.querySelector('button');
  const email = emailInput.value.trim();
  
  if (!email || !isValidEmail(email)) {
    showNotification('Por favor, insira um e-mail válido', 'error');
    return;
  }
  
  // Show loading state
  const originalButtonContent = submitButton.innerHTML;
  submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
  submitButton.disabled = true;
  
  // Simulate API call
  setTimeout(() => {
    // In real app, make API call here
    console.log('Newsletter subscription:', email);
    
    showNotification('Obrigado! Você foi inscrito em nossa newsletter.', 'success');
    emailInput.value = '';
    
    // Reset button
    submitButton.innerHTML = originalButtonContent;
    submitButton.disabled = false;
  }, 1500);
}

// ===== NOTIFICATION SYSTEM =====
function showNotification(message, type = 'info', duration = 5000) {
  // Create notification element
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.innerHTML = `
    <div class="notification-content">
      <div class="notification-icon">
        <i class="fas ${getNotificationIcon(type)}"></i>
      </div>
      <div class="notification-message">${message}</div>
      <button class="notification-close" onclick="closeNotification(this)">
        <i class="fas fa-times"></i>
      </button>
    </div>
  `;
  
  // Add styles
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: ${getNotificationColor(type)};
    color: white;
    padding: 16px 20px;
    border-radius: 12px;
    box-shadow: 0 10px 25px rgba(0,0,0,0.1);
    z-index: 1080;
    max-width: 400px;
    animation: slideInRight 0.3s ease-out;
  `;
  
  // Add to page
  document.body.appendChild(notification);
  
  // Auto remove
  setTimeout(() => {
    closeNotification(notification.querySelector('.notification-close'));
  }, duration);
}

function getNotificationIcon(type) {
  const icons = {
    success: 'fa-check-circle',
    error: 'fa-exclamation-circle',
    warning: 'fa-exclamation-triangle',
    info: 'fa-info-circle'
  };
  return icons[type] || icons.info;
}

function getNotificationColor(type) {
  const colors = {
    success: '#10b981',
    error: '#ef4444',
    warning: '#f59e0b',
    info: '#3b82f6'
  };
  return colors[type] || colors.info;
}

function closeNotification(closeButton) {
  const notification = closeButton.closest('.notification');
  if (notification) {
    notification.style.animation = 'slideOutRight 0.3s ease-in forwards';
    setTimeout(() => {
      notification.remove();
    }, 300);
  }
}

// ===== TERMS AND PRIVACY MODALS =====
function openTerms() {
  const modal = createInfoModal('Termos de Uso', getTermsContent());
  document.body.appendChild(modal);
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function openPrivacy() {
  const modal = createInfoModal('Política de Privacidade', getPrivacyContent());
  document.body.appendChild(modal);
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function createInfoModal(title, content) {
  const modal = document.createElement('div');
  modal.className = 'modal info-modal';
  modal.innerHTML = `
    <div class="modal-content">
      <div class="modal-header">
        <h3>${title}</h3>
        <button class="modal-close" onclick="closeInfoModal(this)">
          <i class="fas fa-times"></i>
        </button>
      </div>
      <div class="modal-body info-modal-body">
        ${content}
      </div>
    </div>
  `;
  
  // Add styles for info modal
  const style = document.createElement('style');
  style.textContent = `
    .info-modal .modal-content {
      max-width: 600px;
      max-height: 80vh;
    }
    .info-modal-body {
      max-height: 60vh;
      overflow-y: auto;
      padding: 0 4px;
    }
    .info-modal-body h4 {
      color: var(--primary-color);
      margin-top: 1.5rem;
      margin-bottom: 0.75rem;
    }
    .info-modal-body p {
      margin-bottom: 1rem;
      line-height: 1.6;
    }
    .modal-close {
      position: absolute;
      top: 1rem;
      right: 1rem;
      background: var(--gray-100);
      border: none;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: background 0.2s;
    }
    .modal-close:hover {
      background: var(--gray-200);
    }
  `;
  
  document.head.appendChild(style);
  
  return modal;
}

function closeInfoModal(closeButton) {
  const modal = closeButton.closest('.modal');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
    setTimeout(() => {
      modal.remove();
    }, 300);
  }
}

function getTermsContent() {
  return `
    <h4>1. Aceitação dos Termos</h4>
    <p>Ao utilizar nossos serviços, você concorda com estes Termos de Uso e nossa Política de Privacidade.</p>
    
    <h4>2. Serviços Oferecidos</h4>
    <p>A Campos Cardiologia oferece serviços de telemedicina para consultas cardiológicas, prevenção e acompanhamento de saúde cardiovascular.</p>
    
    <h4>3. Responsabilidades do Paciente</h4>
    <p>O paciente deve fornecer informações precisas e completas sobre seu estado de saúde e histórico médico.</p>
    
    <h4>4. Limitações dos Serviços</h4>
    <p>A telemedicina não substitui consultas presenciais quando necessário. Em casos de emergência, procure imediatamente um hospital.</p>
    
    <h4>5. Privacidade e Confidencialidade</h4>
    <p>Todas as informações médicas são tratadas com total confidencialidade, seguindo as normas do CFM e LGPD.</p>
    
    <h4>6. Cancelamentos e Reagendamentos</h4>
    <p>Cancelamentos devem ser feitos com até 4 horas de antecedência. Reagendamentos podem ser solicitados através dos nossos canais de contato.</p>
    
    <h4>7. Modificações nos Termos</h4>
    <p>Estes termos podem ser atualizados periodicamente. As alterações serão comunicadas através de nossos canais oficiais.</p>
  `;
}

function getPrivacyContent() {
  return `
    <h4>1. Coleta de Informações</h4>
    <p>Coletamos apenas informações necessárias para prestação dos nossos serviços médicos, incluindo dados pessoais e informações de saúde.</p>
    
    <h4>2. Uso das Informações</h4>
    <p>Suas informações são utilizadas exclusivamente para:</p>
    <ul>
      <li>Prestação de serviços médicos</li>
      <li>Comunicação sobre consultas e tratamentos</li>
      <li>Melhoria dos nossos serviços</li>
    </ul>
    
    <h4>3. Compartilhamento de Dados</h4>
    <p>Não compartilhamos suas informações com terceiros, exceto quando exigido por lei ou com seu consentimento expresso.</p>
    
    <h4>4. Segurança dos Dados</h4>
    <p>Utilizamos medidas técnicas e organizacionais apropriadas para proteger suas informações pessoais contra acesso não autorizado.</p>
    
    <h4>5. Seus Direitos</h4>
    <p>Você tem o direito de acessar, corrigir, excluir ou portar seus dados pessoais. Entre em contato conosco para exercer esses direitos.</p>
    
    <h4>6. Cookies e Tecnologias Similares</h4>
    <p>Utilizamos cookies para melhorar sua experiência em nosso site. Você pode gerenciar suas preferências de cookies nas configurações do navegador.</p>
    
    <h4>7. Contato</h4>
    <p>Para questões sobre privacidade, entre em contato através do e-mail: privacidade@camposcardiologia.com.br</p>
  `;
}

// ===== UTILITY FUNCTIONS =====
function debounce(func, wait, immediate) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      timeout = null;
      if (!immediate) func(...args);
    };
    const callNow = immediate && !timeout;
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
    if (callNow) func(...args);
  };
}

function throttle(func, limit) {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

// ===== PERFORMANCE OPTIMIZATION =====
function lazyLoadImages() {
  const images = document.querySelectorAll('img[data-src]');
  
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.classList.remove('lazy');
          imageObserver.unobserve(img);
        }
      });
    });
    
    images.forEach(img => imageObserver.observe(img));
  } else {
    // Fallback for browsers without IntersectionObserver
    images.forEach(img => {
      img.src = img.dataset.src;
      img.classList.remove('lazy');
    });
  }
}

// ===== GLOBAL FUNCTION EXPORTS =====
window.nextDepoimento = nextDepoimento;
window.prevDepoimento = prevDepoimento;
window.currentDepoimento = currentDepoimento;
window.toggleFAQ = toggleFAQ;
window.closeModal = closeModal;
window.openTerms = openTerms;
window.openPrivacy = openPrivacy;
window.closeNotification = closeNotification;
window.closeInfoModal = closeInfoModal;

// ===== CSS ANIMATIONS FOR NOTIFICATIONS =====
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
  @keyframes slideInRight {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  @keyframes slideOutRight {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(100%);
      opacity: 0;
    }
  }
  
  .notification-content {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  
  .notification-icon {
    flex-shrink: 0;
  }
  
  .notification-message {
    flex: 1;
  }
  
  .notification-close {
    background: rgba(255,255,255,0.2);
    border: none;
    color: white;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    transition: background 0.2s;
    flex-shrink: 0;
  }
  
  .notification-close:hover {
    background: rgba(255,255,255,0.3);
  }
`;
document.head.appendChild(notificationStyles);
