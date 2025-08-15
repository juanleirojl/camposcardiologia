/* ===== SISTEMA DE TEMAS E MODAIS ELEGANTES ===== */

// Sistema de Temas
class ThemeManager {
    constructor() {
        this.currentTheme = localStorage.getItem('theme') || 'blue';
        this.themeToggle = document.getElementById('themeToggle');
        this.init();
    }

    init() {
        this.applyTheme(this.currentTheme);
        this.bindEvents();
    }

    bindEvents() {
        if (this.themeToggle) {
            this.themeToggle.addEventListener('click', () => this.toggleTheme());
        }
    }

    toggleTheme() {
        this.currentTheme = this.currentTheme === 'blue' ? 'cardio' : 'blue';
        this.applyTheme(this.currentTheme);
        localStorage.setItem('theme', this.currentTheme);
        
        // Feedback visual
        this.showThemeChangeToast();
    }

    applyTheme(theme) {
        document.body.setAttribute('data-theme', theme === 'blue' ? '' : 'cardio');
        
        if (this.themeToggle) {
            const themeText = this.themeToggle.querySelector('.theme-text');
            const themeIcon = this.themeToggle.querySelector('i');
            
            if (theme === 'cardio') {
                themeText.textContent = 'Azul';
                themeIcon.className = 'fas fa-droplet';
            } else {
                themeText.textContent = 'Cardio';
                themeIcon.className = 'fas fa-heart';
            }
        }
    }

    showThemeChangeToast() {
        const themeName = this.currentTheme === 'cardio' ? 'Vermelho Cardiológico' : 'Azul Médico';
        ToastManager.show({
            title: 'Tema Alterado!',
            message: `Tema alterado para ${themeName}`,
            type: 'success'
        });
    }
}

// Sistema de Modais Elegantes
class ModalManager {
    static show(options) {
        const {
            title = 'Atenção',
            message = '',
            type = 'info', // success, error, warning, info
            confirmText = 'OK',
            cancelText = 'Cancelar',
            showCancel = false,
            onConfirm = null,
            onCancel = null
        } = options;

        // Remove modal anterior se existir
        const existingModal = document.querySelector('.elegant-modal');
        if (existingModal) {
            existingModal.remove();
        }

        // Cria modal
        const modal = document.createElement('div');
        modal.className = 'elegant-modal';
        
        const iconMap = {
            success: 'fas fa-check-circle',
            error: 'fas fa-times-circle',
            warning: 'fas fa-exclamation-triangle',
            info: 'fas fa-info-circle'
        };

        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-icon ${type}">
                    <i class="${iconMap[type]}"></i>
                </div>
                <h3 class="modal-title">${title}</h3>
                <p class="modal-message">${message}</p>
                <div class="modal-actions">
                    ${showCancel ? `<button class="modal-btn secondary" data-action="cancel">${cancelText}</button>` : ''}
                    <button class="modal-btn primary" data-action="confirm">${confirmText}</button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        // Anima entrada
        setTimeout(() => modal.classList.add('show'), 10);

        // Event listeners
        const confirmBtn = modal.querySelector('[data-action="confirm"]');
        const cancelBtn = modal.querySelector('[data-action="cancel"]');

        confirmBtn.addEventListener('click', () => {
            if (onConfirm) onConfirm();
            this.close(modal);
        });

        if (cancelBtn) {
            cancelBtn.addEventListener('click', () => {
                if (onCancel) onCancel();
                this.close(modal);
            });
        }

        // Fecha com ESC
        const handleKeydown = (e) => {
            if (e.key === 'Escape') {
                this.close(modal);
                document.removeEventListener('keydown', handleKeydown);
            }
        };
        document.addEventListener('keydown', handleKeydown);

        // Fecha clicando fora
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.close(modal);
            }
        });

        return modal;
    }

    static close(modal) {
        modal.classList.remove('show');
        setTimeout(() => modal.remove(), 300);
    }
}

// Sistema de Toast Notifications
class ToastManager {
    static container = null;

    static init() {
        if (!this.container) {
            this.container = document.createElement('div');
            this.container.className = 'toast-container';
            document.body.appendChild(this.container);
        }
    }

    static show(options) {
        this.init();

        const {
            title = '',
            message = '',
            type = 'info', // success, error, warning, info
            duration = 4000,
            closable = true
        } = options;

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;

        const iconMap = {
            success: 'fas fa-check-circle',
            error: 'fas fa-times-circle',
            warning: 'fas fa-exclamation-triangle',
            info: 'fas fa-info-circle'
        };

        toast.innerHTML = `
            <div class="toast-icon">
                <i class="${iconMap[type]}"></i>
            </div>
            <div class="toast-content">
                ${title ? `<div class="toast-title">${title}</div>` : ''}
                <div class="toast-message">${message}</div>
            </div>
            ${closable ? '<button class="toast-close"><i class="fas fa-times"></i></button>' : ''}
        `;

        this.container.appendChild(toast);

        // Anima entrada
        setTimeout(() => toast.classList.add('show'), 10);

        // Close button
        const closeBtn = toast.querySelector('.toast-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => this.close(toast));
        }

        // Auto close
        if (duration > 0) {
            setTimeout(() => this.close(toast), duration);
        }

        return toast;
    }

    static close(toast) {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }
}

// Validações Melhoradas
class FormValidator {
    static validateField(field) {
        const fieldType = field.type || field.tagName.toLowerCase();
        const value = field.value.trim();
        let isValid = true;
        let errorMessage = '';

        // Remove classe de erro anterior
        field.classList.remove('error');

        // Validações específicas
        switch (field.name) {
            case 'nome':
                if (!value || value.length < 2) {
                    isValid = false;
                    errorMessage = 'Nome deve ter pelo menos 2 caracteres';
                }
                break;

            case 'cpf':
                if (!this.validateCPF(value)) {
                    isValid = false;
                    errorMessage = 'CPF inválido';
                }
                break;

            case 'email':
                if (!this.validateEmail(value)) {
                    isValid = false;
                    errorMessage = 'E-mail inválido';
                }
                break;

            case 'telefone':
                if (!this.validatePhone(value)) {
                    isValid = false;
                    errorMessage = 'Telefone inválido';
                }
                break;

            case 'dataNascimento':
                if (!this.validateBirthDate(value)) {
                    isValid = false;
                    errorMessage = 'Data de nascimento inválida';
                }
                break;

            default:
                if (field.hasAttribute('required') && !value) {
                    isValid = false;
                    errorMessage = 'Campo obrigatório';
                }
        }

        // Aplica estado visual
        if (!isValid) {
            field.classList.add('error');
            const errorElement = field.parentElement.querySelector('.form-error');
            if (errorElement) {
                errorElement.textContent = errorMessage;
            }
        }

        return { isValid, errorMessage };
    }

    static validateCPF(cpf) {
        cpf = cpf.replace(/[^\d]/g, '');
        
        if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) {
            return false;
        }

        // Validação dos dígitos verificadores
        let sum = 0;
        for (let i = 0; i < 9; i++) {
            sum += parseInt(cpf[i]) * (10 - i);
        }
        let firstDigit = 11 - (sum % 11);
        if (firstDigit >= 10) firstDigit = 0;

        sum = 0;
        for (let i = 0; i < 10; i++) {
            sum += parseInt(cpf[i]) * (11 - i);
        }
        let secondDigit = 11 - (sum % 11);
        if (secondDigit >= 10) secondDigit = 0;

        return parseInt(cpf[9]) === firstDigit && parseInt(cpf[10]) === secondDigit;
    }

    static validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    static validatePhone(phone) {
        const phoneRegex = /^\(\d{2}\)\s\d{4,5}-\d{4}$/;
        return phoneRegex.test(phone) || /^\d{10,11}$/.test(phone.replace(/[^\d]/g, ''));
    }

    static validateBirthDate(date) {
        const birthDate = new Date(date);
        const today = new Date();
        const age = today.getFullYear() - birthDate.getFullYear();
        
        return birthDate < today && age >= 0 && age <= 120;
    }
}

// Máscaras de Input
class InputMasks {
    static init() {
        // CPF Mask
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

        // Phone Mask
        const phoneInput = document.getElementById('telefone');
        if (phoneInput) {
            phoneInput.addEventListener('input', (e) => {
                let value = e.target.value.replace(/\D/g, '');
                if (value.length <= 11) {
                    value = value.replace(/(\d{2})(\d)/, '($1) $2');
                    value = value.replace(/(\d{4,5})(\d{4})$/, '$1-$2');
                    e.target.value = value;
                }
            });
        }
    }
}

// Time Slots Handler
class TimeSlotManager {
    static init() {
        const timeSlots = document.querySelectorAll('.time-slot');
        timeSlots.forEach(slot => {
            slot.addEventListener('click', (e) => {
                // Remove seleção anterior
                timeSlots.forEach(s => s.classList.remove('selected'));
                
                // Adiciona seleção atual
                e.target.classList.add('selected');
                
                // Salva valor
                const hiddenInput = document.getElementById('horarioSelecionado') || 
                    (() => {
                        const input = document.createElement('input');
                        input.type = 'hidden';
                        input.name = 'horario';
                        input.id = 'horarioSelecionado';
                        e.target.closest('form').appendChild(input);
                        return input;
                    })();
                
                hiddenInput.value = e.target.dataset.time;
            });
        });
    }
}

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    // Inicializa sistemas
    new ThemeManager();
    InputMasks.init();
    TimeSlotManager.init();

    // Validação em tempo real
    const formInputs = document.querySelectorAll('.form-input-elegant');
    formInputs.forEach(input => {
        input.addEventListener('blur', () => FormValidator.validateField(input));
        input.addEventListener('input', () => {
            // Remove erro ao digitar
            if (input.classList.contains('error')) {
                input.classList.remove('error');
            }
        });
    });

    // Override das funções originais para usar sistema elegante
    window.showNotification = (message, type = 'info') => {
        ToastManager.show({
            title: type === 'success' ? 'Sucesso!' : type === 'error' ? 'Erro!' : 'Aviso!',
            message,
            type
        });
    };

    // Intercepta submit do formulário
    const agendamentoForm = document.getElementById('agendamentoForm');
    if (agendamentoForm) {
        agendamentoForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Valida todos os campos visíveis
            const activeStep = document.querySelector('.form-step.active');
            const inputs = activeStep.querySelectorAll('.form-input-elegant[required]');
            let hasErrors = false;

            inputs.forEach(input => {
                const validation = FormValidator.validateField(input);
                if (!validation.isValid) {
                    hasErrors = true;
                }
            });

            if (!hasErrors) {
                // Simula envio
                ModalManager.show({
                    title: '🎉 Agendamento Realizado!',
                    message: 'Sua consulta foi agendada com sucesso! Você receberá um e-mail de confirmação em breve.',
                    type: 'success',
                    confirmText: 'Entendi',
                    onConfirm: () => {
                        agendamentoForm.reset();
                        // Volta para primeiro step
                        document.querySelectorAll('.form-step').forEach((step, index) => {
                            step.classList.toggle('active', index === 0);
                        });
                        document.querySelectorAll('.step-item').forEach((item, index) => {
                            item.classList.toggle('active', index === 0);
                        });
                    }
                });
            } else {
                ToastManager.show({
                    title: 'Erro no Formulário',
                    message: 'Por favor, corrija os campos destacados em vermelho.',
                    type: 'error'
                });
            }
        });
    }
});

// Exporta classes para uso global
window.ThemeManager = ThemeManager;
window.ModalManager = ModalManager;
window.ToastManager = ToastManager;
window.FormValidator = FormValidator;
