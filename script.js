const firebaseConfig = {
    apiKey: "AIzaSyCwMYuO5CNRT_GNVJoIPID8hExZIWYfLLo",
    authDomain: "vida-com-proposito-65198.firebaseapp.com",
    projectId: "vida-com-proposito-65198",
    storageBucket: "vida-com-proposito-65198.firebasestorage.app",
    messagingSenderId: "535314440310",
    appId: "1:535314440310:web:0bdcb26ff053fca859bf57"
};

firebase.initializeApp(firebaseConfig);

let isLoggedIn = false;
let currentUser = null;

function checkAuthState() {
    const userData = localStorage.getItem('vida-com-proposito-user');
    if (userData) {
        try {
            currentUser = JSON.parse(userData);
            isLoggedIn = true;
            updateUIForAuth();
        } catch (e) {
            console.error('Erro ao carregar dados do usuário:', e);
            localStorage.removeItem('vida-com-proposito-user');
        }
    }
}

function updateUIForAuth() {
    const userArea = document.getElementById('user-area');
    const authForms = document.getElementById('auth-forms');
    const userName = document.getElementById('user-name');
    const headerCta = document.getElementById('header-cta');

    if (isLoggedIn && currentUser) {
        userArea.style.display = 'block';
        authForms.style.display = 'none';
        userName.textContent = currentUser.name.split(' ')[0];

        if (headerCta) {
            headerCta.textContent = 'Acessar Ebook';
            headerCta.onclick = function () {
                window.open('https://pay.kiwify.com.br/umYJLhC', '_blank');
            };
        }
    } else {
        userArea.style.display = 'none';
        authForms.style.display = 'block';

        if (headerCta) {
            headerCta.textContent = 'Acessar o Ebook';
            headerCta.onclick = function () {
                document.getElementById('login-section').scrollIntoView({ behavior: 'smooth' });
            };
        }
    }
}

document.addEventListener('DOMContentLoaded', function () {
    checkAuthState();

    document.getElementById('current-year').textContent = new Date().getFullYear();

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });

                const nav = document.querySelector('.nav');
                if (nav) nav.classList.remove('active');
            }
        });
    });

    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const nav = document.querySelector('.nav');

    if (mobileMenuToggle && nav) {
        mobileMenuToggle.addEventListener('click', function () {
            nav.classList.toggle('active');
            const icon = this.querySelector('i');
            if (icon) {
                icon.className = nav.classList.contains('active') ? 'fas fa-times' : 'fas fa-bars';
            }
        });
    }

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function () {
            if (nav) nav.classList.remove('active');
            const toggle = document.getElementById('mobile-menu-toggle');
            if (toggle) {
                const icon = toggle.querySelector('i');
                if (icon) icon.className = 'fas fa-bars';
            }
        });
    });

    const backToTopBtn = document.getElementById('back-to-top');

    if (backToTopBtn) {
        window.addEventListener('scroll', function () {
            if (window.pageYOffset > 300) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });

        backToTopBtn.addEventListener('click', function () {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    const darkModeToggle = document.getElementById('toggle-dark-mode');
    if (darkModeToggle) {
        const darkModeIcon = darkModeToggle.querySelector('i');
        const prefersDarkMode = window.matchMedia('(prefers-color-scheme: dark)');
        const savedTheme = localStorage.getItem('theme');

        if (savedTheme === 'dark' || (!savedTheme && prefersDarkMode.matches)) {
            document.body.classList.add('dark-mode');
            if (darkModeIcon) darkModeIcon.className = 'fas fa-sun';
        }

        darkModeToggle.addEventListener('click', function () {
            document.body.classList.toggle('dark-mode');

            if (darkModeIcon) {
                if (document.body.classList.contains('dark-mode')) {
                    darkModeIcon.className = 'fas fa-sun';
                    localStorage.setItem('theme', 'dark');
                } else {
                    darkModeIcon.className = 'fas fa-moon';
                    localStorage.setItem('theme', 'light');
                }
            }
        });
    }

    const sampleModal = document.getElementById('sample-modal');
    const sampleCtaButtons = document.querySelectorAll('#sample-cta, #hero-cta, #story-cta');
    const modalClose = document.getElementById('modal-close');

    if (sampleModal && modalClose) {
        sampleCtaButtons.forEach(button => {
            if (button) {
                button.addEventListener('click', function () {
                    sampleModal.style.display = 'block';
                    document.body.style.overflow = 'hidden';
                });
            }
        });

        modalClose.addEventListener('click', function () {
            sampleModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });

        window.addEventListener('click', function (e) {
            if (e.target === sampleModal) {
                sampleModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    }

    const emailForm = document.getElementById('email-form');

    if (emailForm) {
        emailForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput.value;

            if (email && validateEmail(email)) {
                emailInput.value = '';
                showSuccessMessage('Obrigado! Você receberá os devocionais gratuitos em breve.');
            } else {
                showError(document.createElement('div'), 'Por favor, insira um email válido.');
            }
        });
    }

    const authTabs = document.querySelectorAll('.auth-tab');
    const authForms = document.querySelectorAll('.auth-form');

    authTabs.forEach(tab => {
        tab.addEventListener('click', function () {
            const tabName = this.getAttribute('data-tab');

            authTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');

            authForms.forEach(form => {
                if (form.id === `${tabName}-form`) {
                    form.classList.add('active');
                } else {
                    form.classList.remove('active');
                }
            });

            const errorElement = document.getElementById(`${tabName}-error`);
            if (errorElement) errorElement.style.display = 'none';
        });
    });

    const loginForm = document.getElementById('login-form');
    const loginError = document.getElementById('login-error');

    if (loginForm) {
        loginForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;

            if (!email || !password) {
                showError(loginError, 'Por favor, preencha todos os campos.');
                return;
            }

            if (!validateEmail(email)) {
                showError(loginError, 'Por favor, insira um email válido.');
                return;
            }

            simulateLogin(email, password);
        });
    }

    const signupForm = document.getElementById('signup-form');
    const signupError = document.getElementById('signup-error');

    if (signupForm) {
        signupForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const name = document.getElementById('signup-name').value;
            const email = document.getElementById('signup-email').value;
            const password = document.getElementById('signup-password').value;
            const confirmPassword = document.getElementById('confirm-password').value;

            if (!name || !email || !password || !confirmPassword) {
                showError(signupError, 'Por favor, preencha todos os campos.');
                return;
            }

            if (!validateEmail(email)) {
                showError(signupError, 'Por favor, insira um email válido.');
                return;
            }

            if (password.length < 6) {
                showError(signupError, 'A senha deve ter pelo menos 6 caracteres.');
                return;
            }

            if (password !== confirmPassword) {
                showError(signupError, 'As senhas não coincidem.');
                return;
            }

            simulateSignup(name, email, password);
        });
    }

    const logoutBtn = document.getElementById('logout-btn');

    if (logoutBtn) {
        logoutBtn.addEventListener('click', function () {
            simulateLogout();
        });
    }

    const accessEbookBtn = document.getElementById('access-ebook-btn');

    if (accessEbookBtn) {
        accessEbookBtn.addEventListener('click', function () {
            window.open('https://pay.kiwify.com.br/umYJLhC', '_blank');
        });
    }

    const finalCtaBtn = document.getElementById('final-cta');

    if (finalCtaBtn) {
        finalCtaBtn.addEventListener('click', function () {
            if (isLoggedIn) {
                window.open('https://pay.kiwify.com.br/umYJLhC', '_blank');
            } else {
                document.getElementById('login-section').scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    const headerCtaBtn = document.getElementById('header-cta');

    if (headerCtaBtn) {
        headerCtaBtn.addEventListener('click', function () {
            if (isLoggedIn) {
                window.open('https://pay.kiwify.com.br/umYJLhC', '_blank');
            } else {
                document.getElementById('login-section').scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.feature-card, .testimonial-card, .reason-card, .story-step').forEach(el => {
        observer.observe(el);
    });

    const animateStyle = document.createElement('style');
    animateStyle.textContent = `
        .feature-card, .testimonial-card, .reason-card, .story-step {
            opacity: 0;
            transform: translateY(20px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        
        .feature-card.animate-in, 
        .testimonial-card.animate-in, 
        .reason-card.animate-in,
        .story-step.animate-in {
            opacity: 1;
            transform: translateY(0);
        }
        
        .story-step:nth-child(2) { transition-delay: 0.1s; }
        .story-step:nth-child(3) { transition-delay: 0.2s; }
    `;
    document.head.appendChild(animateStyle);
});

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showError(errorElement, message) {
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
}

function simulateLogin(email, password) {
    setTimeout(() => {
        if (email && password) {
            const existingUser = localStorage.getItem('vida-com-proposito-user');

            if (existingUser) {
                try {
                    currentUser = JSON.parse(existingUser);

                    if (currentUser.email === email) {
                        isLoggedIn = true;
                        updateUIForAuth();
                        showSuccessMessage('Login realizado com sucesso!');

                        const sampleModal = document.getElementById('sample-modal');
                        if (sampleModal) {
                            sampleModal.style.display = 'none';
                            document.body.style.overflow = 'auto';
                        }

                        const loginForm = document.getElementById('login-form');
                        const loginError = document.getElementById('login-error');
                        if (loginForm) loginForm.reset();
                        if (loginError) loginError.style.display = 'none';
                    } else {
                        const loginError = document.getElementById('login-error');
                        showError(loginError, 'Email ou senha incorretos.');
                    }
                } catch (e) {
                    console.error('Erro ao processar login:', e);
                }
            } else {
                currentUser = {
                    name: email.split('@')[0],
                    email: email
                };

                localStorage.setItem('vida-com-proposito-user', JSON.stringify(currentUser));
                isLoggedIn = true;
                updateUIForAuth();
                showSuccessMessage('Conta criada e login realizado com sucesso!');

                const sampleModal = document.getElementById('sample-modal');
                if (sampleModal) {
                    sampleModal.style.display = 'none';
                    document.body.style.overflow = 'auto';
                }

                const loginForm = document.getElementById('login-form');
                const loginError = document.getElementById('login-error');
                if (loginForm) loginForm.reset();
                if (loginError) loginError.style.display = 'none';
            }
        } else {
            const loginError = document.getElementById('login-error');
            showError(loginError, 'Email ou senha incorretos.');
        }
    }, 500);
}

function simulateSignup(name, email, password) {
    setTimeout(() => {
        const existingUser = localStorage.getItem('vida-com-proposito-user');

        if (existingUser) {
            try {
                const user = JSON.parse(existingUser);
                if (user.email === email) {
                    const signupError = document.getElementById('signup-error');
                    showError(signupError, 'Este email já está cadastrado.');
                    return;
                }
            } catch (e) {
                console.error('Erro ao verificar usuário:', e);
            }
        }

        currentUser = {
            name: name,
            email: email
        };

        localStorage.setItem('vida-com-proposito-user', JSON.stringify(currentUser));
        isLoggedIn = true;
        updateUIForAuth();
        showSuccessMessage('Conta criada com sucesso! Bem-vindo(a)!');

        const signupForm = document.getElementById('signup-form');
        const signupError = document.getElementById('signup-error');
        if (signupForm) signupForm.reset();
        if (signupError) signupError.style.display = 'none';

        const authTabs = document.querySelectorAll('.auth-tab');
        const authForms = document.querySelectorAll('.auth-form');

        authTabs.forEach(t => t.classList.remove('active'));
        const loginTab = document.querySelector('.auth-tab[data-tab="login"]');
        if (loginTab) loginTab.classList.add('active');

        authForms.forEach(form => {
            if (form.id === 'login-form') {
                form.classList.add('active');
            } else {
                form.classList.remove('active');
            }
        });
    }, 500);
}

function simulateLogout() {
    setTimeout(() => {
        isLoggedIn = false;
        currentUser = null;
        localStorage.removeItem('vida-com-proposito-user');
        updateUIForAuth();
        showSuccessMessage('Logout realizado com sucesso. Até breve!');
    }, 300);
}

function showSuccessMessage(message) {
    const messageEl = document.createElement('div');
    messageEl.className = 'success-message';
    messageEl.textContent = message;
    messageEl.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background-color: #28a745;
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease;
        font-weight: 500;
    `;

    document.body.appendChild(messageEl);

    setTimeout(() => {
        messageEl.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (messageEl.parentNode) {
                document.body.removeChild(messageEl);
            }
        }, 300);
    }, 3000);
}

const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);