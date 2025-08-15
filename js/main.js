// ===== MAIN JAVASCRIPT FILE =====

// Global Variables
let currentStep = 1;
let currentDepoimento = 0;
let selectedTimeSlot = null;
let formData = {
  personal: {},
  specialty: {},
  appointment: {}
};

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
});

function initializeApp() {
  // Hide loader after page load
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) {
      loader.classList.add('hidden');
      setTimeout(() => {
        loader.style.display = 'none';
      }, 500);
    }
  }, 1500);

  // Initialize components
  initializeHeader();
  initializeMobileMenu();
  initializeFormValidation();
  initializeDatePicker();
  initializeTimeSlots();
  initializeDepoimentos();
  initializeFAQ();
  initializeNewsletterForm();
  initializeSmoothScrolling();
  
  // Set minimum date for appointment
  setMinimumDate();
  
  // Initialize AOS if available
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 800,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  
  console.log('Campos Cardiologia - Sistema Inicializado ✨');
}

// ===== HEADER FUNCTIONALITY =====
function initializeHeader() {
  const header = document.getElementById('header');
  const navLinks = document.querySelectorAll('.nav-link');
  
  // Header scroll effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    
    // Update active nav link based on scroll position
    updateActiveNavLink();
  });
  
  // Smooth scroll for nav links
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href').substring(1);
      scrollToSection(targetId);
    });
  });
}

function updateActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  
  let currentSection = '';
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute('id');
    }
  });
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${currentSection}`) {
      link.classList.add('active');
    }
  });
}

// ===== MOBILE MENU =====
function initializeMobileMenu() {
  const mobileMenuToggle = document.getElementById('mobileMenuToggle');
  const mobileMenuClose = document.getElementById('mobileMenuClose');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
  
  if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
      mobileMenu.classList.add('active');
      mobileMenuToggle.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  }
  
  if (mobileMenuClose) {
    mobileMenuClose.addEventListener('click', closeMobileMenu);
  }
  
  // Close menu when clicking on links
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href').substring(1);
      closeMobileMenu();
      setTimeout(() => {
        scrollToSection(targetId);
      }, 300);
    });
  });
  
  // Close menu when clicking outside
  mobileMenu.addEventListener('click', (e) => {
    if (e.target === mobileMenu) {
      closeMobileMenu();
    }
  });
}

function closeMobileMenu() {
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileMenuToggle = document.getElementById('mobileMenuToggle');
  
  mobileMenu.classList.remove('active');
  mobileMenuToggle.classList.remove('active');
  document.body.style.overflow = '';
}

// ===== SMOOTH SCROLLING =====
function initializeSmoothScrolling() {
  document.documentElement.style.scrollBehavior = 'smooth';
}

function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (section) {
    const headerHeight = document.getElementById('header').offsetHeight;
    const sectionTop = section.offsetTop - headerHeight - 20;
    
    window.scrollTo({
      top: sectionTop,
      behavior: 'smooth'
    });
  }
}

// ===== APPOINTMENT FORM =====
function nextStep() {
  if (validateCurrentStep()) {
    updateStepIndicator(currentStep, 'completed');
    currentStep++;
    showStep(currentStep);
    updateStepIndicator(currentStep, 'active');
    updateSummary();
  }
}

function prevStep() {
  if (currentStep > 1) {
    updateStepIndicator(currentStep, '');
    currentStep--;
    showStep(currentStep);
    updateStepIndicator(currentStep, 'active');
  }
}

function showStep(stepNumber) {
  const steps = document.querySelectorAll('.form-step');
  
  steps.forEach(step => {
    step.classList.remove('active');
  });
  
  const currentStepElement = document.querySelector(`[data-step="${stepNumber}"]`);
  if (currentStepElement) {
    currentStepElement.classList.add('active');
  }
  
  // Load time slots if it's step 3
  if (stepNumber === 3) {
    loadAvailableTimeSlots();
  }
}

function updateStepIndicator(stepNumber, status) {
  const stepItem = document.querySelector(`.step-item:nth-child(${stepNumber})`);
  if (stepItem) {
    stepItem.classList.remove('active', 'completed');
    if (status) {
      stepItem.classList.add(status);
    }
  }
}

function validateCurrentStep() {
  const currentStepElement = document.querySelector('.form-step.active');
  const requiredFields = currentStepElement.querySelectorAll('[required]');
  let isValid = true;
  
  requiredFields.forEach(field => {
    if (!field.value.trim()) {
      isValid = false;
      field.classList.add('error');
      showFieldError(field, 'Este campo é obrigatório');
    } else {
      field.classList.remove('error');
      hideFieldError(field);
    }
  });
  
  // Additional validations based on step
  if (currentStep === 1) {
    isValid = validatePersonalData() && isValid;
  } else if (currentStep === 2) {
    isValid = validateSpecialtySelection() && isValid;
  } else if (currentStep === 3) {
    isValid = validateAppointmentData() && isValid;
  }
  
  return isValid;
}

function validatePersonalData() {
  const cpf = document.getElementById('cpf').value;
  const email = document.getElementById('email').value;
  const telefone = document.getElementById('telefone').value;
  
  let isValid = true;
  
  // Validate CPF
  if (!isValidCPF(cpf)) {
    showFieldError(document.getElementById('cpf'), 'CPF inválido');
    isValid = false;
  }
  
  // Validate email
  if (!isValidEmail(email)) {
    showFieldError(document.getElementById('email'), 'E-mail inválido');
    isValid = false;
  }
  
  // Validate phone
  if (!isValidPhone(telefone)) {
    showFieldError(document.getElementById('telefone'), 'Telefone inválido');
    isValid = false;
  }
  
  return isValid;
}

function validateSpecialtySelection() {
  const especialidade = document.querySelector('input[name="especialidade"]:checked');
  const medica = document.querySelector('input[name="medica"]:checked');
  
  if (!especialidade || !medica) {
    showNotification('Por favor, selecione uma especialidade e uma médica', 'error');
    return false;
  }
  
  return true;
}

function validateAppointmentData() {
  const dataConsulta = document.getElementById('dataConsulta').value;
  const selectedTime = document.querySelector('.time-slot.selected');
  const termos = document.getElementById('termos').checked;
  
  let isValid = true;
  
  if (!dataConsulta) {
    showFieldError(document.getElementById('dataConsulta'), 'Selecione uma data');
    isValid = false;
  }
  
  if (!selectedTime) {
    showNotification('Por favor, selecione um horário', 'error');
    isValid = false;
  }
  
  if (!termos) {
    showNotification('Você deve aceitar os termos de uso', 'error');
    isValid = false;
  }
  
  return isValid;
}

// ===== FORM HELPERS =====
function showFieldError(field, message) {
  hideFieldError(field);
  
  const errorDiv = document.createElement('div');
  errorDiv.className = 'field-error';
  errorDiv.textContent = message;
  errorDiv.style.color = '#ef4444';
  errorDiv.style.fontSize = '0.875rem';
  errorDiv.style.marginTop = '0.25rem';
  
  field.parentNode.appendChild(errorDiv);
}

function hideFieldError(field) {
  const existingError = field.parentNode.querySelector('.field-error');
  if (existingError) {
    existingError.remove();
  }
}

// ===== FORM VALIDATION =====
function initializeFormValidation() {
  const form = document.getElementById('agendamentoForm');
  
  if (form) {
    form.addEventListener('submit', handleFormSubmit);
  }
  
  // Add input masks
  addInputMasks();
  
  // Add real-time validation
  const inputs = document.querySelectorAll('input, select, textarea');
  inputs.forEach(input => {
    input.addEventListener('blur', validateField);
    input.addEventListener('input', clearFieldError);
  });
}

function addInputMasks() {
  // CPF mask
  const cpfInput = document.getElementById('cpf');
  if (cpfInput) {
    cpfInput.addEventListener('input', (e) => {
      let value = e.target.value.replace(/\D/g, '');
      value = value.replace(/(\d{3})(\d)/, '$1.$2');
      value = value.replace(/(\d{3})(\d)/, '$1.$2');
      value = value.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
      e.target.value = value;
    });
  }
  
  // Phone mask
  const telefoneInput = document.getElementById('telefone');
  if (telefoneInput) {
    telefoneInput.addEventListener('input', (e) => {
      let value = e.target.value.replace(/\D/g, '');
      value = value.replace(/(\d{2})(\d)/, '($1) $2');
      value = value.replace(/(\d{5})(\d)/, '$1-$2');
      e.target.value = value;
    });
  }
}

function validateField(e) {
  const field = e.target;
  const value = field.value.trim();
  
  if (field.hasAttribute('required') && !value) {
    showFieldError(field, 'Este campo é obrigatório');
    return false;
  }
  
  switch (field.type) {
    case 'email':
      if (value && !isValidEmail(value)) {
        showFieldError(field, 'E-mail inválido');
        return false;
      }
      break;
    case 'tel':
      if (value && !isValidPhone(value)) {
        showFieldError(field, 'Telefone inválido');
        return false;
      }
      break;
  }
  
  if (field.id === 'cpf' && value && !isValidCPF(value)) {
    showFieldError(field, 'CPF inválido');
    return false;
  }
  
  hideFieldError(field);
  return true;
}

function clearFieldError(e) {
  hideFieldError(e.target);
}

// ===== VALIDATION HELPERS =====
function isValidEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

function isValidPhone(phone) {
  const cleanPhone = phone.replace(/\D/g, '');
  return cleanPhone.length >= 10;
}

function isValidCPF(cpf) {
  const cleanCPF = cpf.replace(/\D/g, '');
  
  if (cleanCPF.length !== 11 || /^(\d)\1{10}$/.test(cleanCPF)) {
    return false;
  }
  
  let sum = 0;
  for (let i = 0; i < 9; i++) {
    sum += parseInt(cleanCPF.charAt(i)) * (10 - i);
  }
  let remainder = (sum * 10) % 11;
  if (remainder === 10 || remainder === 11) remainder = 0;
  if (remainder !== parseInt(cleanCPF.charAt(9))) return false;
  
  sum = 0;
  for (let i = 0; i < 10; i++) {
    sum += parseInt(cleanCPF.charAt(i)) * (11 - i);
  }
  remainder = (sum * 10) % 11;
  if (remainder === 10 || remainder === 11) remainder = 0;
  if (remainder !== parseInt(cleanCPF.charAt(10))) return false;
  
  return true;
}

// ===== DATE AND TIME HANDLING =====
function initializeDatePicker() {
  const dateInput = document.getElementById('dataConsulta');
  if (dateInput) {
    dateInput.addEventListener('change', loadAvailableTimeSlots);
  }
}

function setMinimumDate() {
  const dateInput = document.getElementById('dataConsulta');
  if (dateInput) {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const minDate = tomorrow.toISOString().split('T')[0];
    dateInput.setAttribute('min', minDate);
  }
}

function initializeTimeSlots() {
  // This will be called when date is selected
}

function loadAvailableTimeSlots() {
  const selectedDate = document.getElementById('dataConsulta').value;
  const selectedDoctor = document.querySelector('input[name="medica"]:checked');
  const timeSlotsContainer = document.getElementById('timeSlots');
  
  if (!selectedDate || !selectedDoctor || !timeSlotsContainer) {
    return;
  }
  
  // Clear existing time slots
  timeSlotsContainer.innerHTML = '';
  
  // Generate available time slots based on doctor and date
  const timeSlots = generateTimeSlots(selectedDoctor.value, selectedDate);
  
  timeSlots.forEach(slot => {
    const slotElement = document.createElement('div');
    slotElement.className = `time-slot ${slot.available ? '' : 'disabled'}`;
    slotElement.textContent = slot.time;
    slotElement.setAttribute('data-time', slot.time);
    
    if (slot.available) {
      slotElement.addEventListener('click', () => selectTimeSlot(slotElement));
    }
    
    timeSlotsContainer.appendChild(slotElement);
  });
}

function generateTimeSlots(doctor, date) {
  // Mock data - In real app, this would come from API
  const baseSlots = [
    '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
    '11:00', '11:30', '14:00', '14:30', '15:00', '15:30',
    '16:00', '16:30', '17:00'
  ];
  
  if (doctor === 'antonina') {
    // Antonina has different hours
    return [
      '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
      '14:00', '14:30', '15:00', '15:30', '16:00'
    ].map(time => ({
      time,
      available: Math.random() > 0.3 // 70% chance of being available
    }));
  }
  
  return baseSlots.map(time => ({
    time,
    available: Math.random() > 0.2 // 80% chance of being available
  }));
}

function selectTimeSlot(slotElement) {
  // Remove previous selection
  document.querySelectorAll('.time-slot').forEach(slot => {
    slot.classList.remove('selected');
  });
  
  // Select current slot
  slotElement.classList.add('selected');
  selectedTimeSlot = slotElement.getAttribute('data-time');
  
  updateSummary();
}

// ===== FORM SUBMISSION =====
function handleFormSubmit(e) {
  e.preventDefault();
  
  if (!validateCurrentStep()) {
    return;
  }
  
  // Collect all form data
  const formData = collectFormData();
  
  // Show loading state
  const submitButton = e.target.querySelector('button[type="submit"]');
  const originalText = submitButton.innerHTML;
  submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Agendando...';
  submitButton.disabled = true;
  
  // Simulate API call
  setTimeout(() => {
    // In real app, make API call here
    console.log('Dados do agendamento:', formData);
    
    // Show success modal
    showSuccessModal(formData);
    
    // Reset button
    submitButton.innerHTML = originalText;
    submitButton.disabled = false;
    
    // Reset form
    resetForm();
  }, 2000);
}

function collectFormData() {
  return {
    nome: document.getElementById('nome').value,
    cpf: document.getElementById('cpf').value,
    dataNascimento: document.getElementById('dataNascimento').value,
    sexo: document.getElementById('sexo').value,
    telefone: document.getElementById('telefone').value,
    email: document.getElementById('email').value,
    especialidade: document.querySelector('input[name="especialidade"]:checked')?.value,
    medica: document.querySelector('input[name="medica"]:checked')?.value,
    dataConsulta: document.getElementById('dataConsulta').value,
    horarioConsulta: selectedTimeSlot,
    motivoConsulta: document.getElementById('motivoConsulta').value,
    timestamp: new Date().toISOString()
  };
}

function resetForm() {
  document.getElementById('agendamentoForm').reset();
  currentStep = 1;
  selectedTimeSlot = null;
  
  // Reset step indicators
  document.querySelectorAll('.step-item').forEach((item, index) => {
    item.classList.remove('active', 'completed');
    if (index === 0) {
      item.classList.add('active');
    }
  });
  
  // Show first step
  showStep(1);
  
  // Clear time slots
  const timeSlotsContainer = document.getElementById('timeSlots');
  if (timeSlotsContainer) {
    timeSlotsContainer.innerHTML = '';
  }
  
  // Clear summary
  updateSummary();
}

// ===== SUMMARY UPDATE =====
function updateSummary() {
  const summaryContainer = document.getElementById('summaryContent');
  if (!summaryContainer) return;
  
  const data = {
    nome: document.getElementById('nome')?.value || '',
    especialidade: document.querySelector('input[name="especialidade"]:checked')?.nextElementSibling?.textContent || '',
    medica: getMedicaName(),
    data: document.getElementById('dataConsulta')?.value || '',
    horario: selectedTimeSlot || ''
  };
  
  if (!data.nome && !data.especialidade && !data.medica && !data.data && !data.horario) {
    summaryContainer.innerHTML = '<p>Preencha o formulário para ver o resumo da sua consulta</p>';
    return;
  }
  
  let summaryHTML = '<div class="summary-items">';
  
  if (data.nome) {
    summaryHTML += `
      <div class="summary-item">
        <span class="summary-label">Nome:</span>
        <span class="summary-value">${data.nome}</span>
      </div>`;
  }
  
  if (data.especialidade) {
    summaryHTML += `
      <div class="summary-item">
        <span class="summary-label">Especialidade:</span>
        <span class="summary-value">${data.especialidade}</span>
      </div>`;
  }
  
  if (data.medica) {
    summaryHTML += `
      <div class="summary-item">
        <span class="summary-label">Médica:</span>
        <span class="summary-value">${data.medica}</span>
      </div>`;
  }
  
  if (data.data) {
    const formattedDate = formatDate(data.data);
    summaryHTML += `
      <div class="summary-item">
        <span class="summary-label">Data:</span>
        <span class="summary-value">${formattedDate}</span>
      </div>`;
  }
  
  if (data.horario) {
    summaryHTML += `
      <div class="summary-item">
        <span class="summary-label">Horário:</span>
        <span class="summary-value">${data.horario}</span>
      </div>`;
  }
  
  summaryHTML += '</div>';
  
  summaryContainer.innerHTML = summaryHTML;
}

function getMedicaName() {
  const selectedMedica = document.querySelector('input[name="medica"]:checked');
  if (selectedMedica) {
    const label = selectedMedica.nextElementSibling;
    const nameElement = label.querySelector('h4');
    return nameElement ? nameElement.textContent : '';
  }
  return '';
}

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('pt-BR', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

// ===== GLOBAL FUNCTIONS =====
window.openAgendamento = function(doctorId = null) {
  scrollToSection('agendamento');
  
  if (doctorId) {
    setTimeout(() => {
      const doctorRadio = document.getElementById(`dra-${doctorId}`);
      if (doctorRadio) {
        doctorRadio.checked = true;
      }
    }, 500);
  }
};

window.nextStep = nextStep;
window.prevStep = prevStep;
window.scrollToSection = scrollToSection;

// Export for other modules
window.CamposCardiologia = {
  scrollToSection,
  openAgendamento,
  showNotification,
  formatDate
};
