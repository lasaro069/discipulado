// Mock data for sermons to dynamically populate modal player
const sermonsData = {
    1: {
        title: "Caminando por Fe en Tiempos Inciertos",
        speaker: "Pastor David Gómez",
        date: "02 Ago, 2026",
        tag: "Vida Cristiana",
        desc: "Pasaje clave: Hebreos 11. Este estudio detalla la naturaleza de la fe salvadora y de qué manera la confianza inquebrantable en las promesas divinas nos da valor en momentos de adversidad terrenal. Se examina la paciencia y visión de los patriarcas.",
        duration: "42:00"
    },
    2: {
        title: "La Soberanía de Dios y el Sufrimiento",
        speaker: "Dr. Mateo Rojas",
        date: "26 Jul, 2026",
        tag: "Teología",
        desc: "Pasaje clave: Libro de Job. Analizamos las profundas lecciones sobre la soberanía incomprensible de Dios, la futilidad del juicio apresurado y el consuelo definitivo de descansar en el perfecto y sabio carácter de nuestro Creador.",
        duration: "55:00"
    },
    3: {
        title: "El Pan de Vida que Sacia el Alma",
        speaker: "Pastor David Gómez",
        date: "19 Jul, 2026",
        tag: "Evangelios",
        desc: "Pasaje clave: Juan 6:22-59. Jesús se presenta a sí mismo no como un proveedor terrenal de necesidades temporales, sino como el pan espiritual eterno enviado por el Padre, demandando entrega y fe de parte de Sus discípulos.",
        duration: "38:00"
    }
};

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // THEME TOGGLE
    // ==========================================
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    
    // Check local storage or system preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    let currentTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', currentTheme);

    themeToggleBtn.addEventListener('click', () => {
        const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', nextTheme);
        localStorage.setItem('theme', nextTheme);
        currentTheme = nextTheme;
    });

    // ==========================================
    // MOBILE NAV MENU TOGGLE
    // ==========================================
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMobileMenu = () => {
        mobileMenuBtn.classList.toggle('open');
        navMenu.classList.toggle('open');
        
        // Prevent body scrolling when menu is open
        if (navMenu.classList.contains('open')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    };

    mobileMenuBtn.addEventListener('click', toggleMobileMenu);

    // Close menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('open')) {
                toggleMobileMenu();
            }
        });
    });

    // ==========================================
    // SERMONS CATEGORY FILTER
    // ==========================================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const sermonCards = document.querySelectorAll('.sermon-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from other buttons
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            sermonCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'flex';
                    // Trigger a micro-animation fade in
                    card.style.opacity = '0';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transition = 'opacity 0.4s ease';
                    }, 50);
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // ==========================================
    // SERMON MODAL PLAYER
    // ==========================================
    const sermonModal = document.getElementById('sermon-modal');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const modalOverlay = document.getElementById('modal-overlay');
    const playButtons = document.querySelectorAll('[data-sermon]');
    
    // Modal elements to populate
    const modalTitle = document.getElementById('modal-title');
    const modalSpeaker = document.getElementById('modal-speaker');
    const modalDate = document.getElementById('modal-date');
    const modalTag = document.getElementById('modal-tag');
    const modalDesc = document.getElementById('modal-desc');
    const modalDuration = document.getElementById('modal-duration-lbl');

    const openModal = (sermonId) => {
        const data = sermonsData[sermonId];
        if (!data) return;

        // Populate elements
        modalTitle.textContent = data.title;
        modalSpeaker.textContent = data.speaker;
        modalDate.textContent = data.date;
        modalTag.textContent = data.tag;
        modalDesc.textContent = data.desc;
        modalDuration.textContent = data.duration;

        // Open modal
        sermonModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        sermonModal.setAttribute('aria-hidden', 'true');
        // Restore scrolling if mobile menu is not open
        if (!navMenu.classList.contains('open')) {
            document.body.style.overflow = '';
        }
    };

    playButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Find closest sermon id attribute
            const sermonId = btn.getAttribute('data-sermon');
            openModal(sermonId);
        });
    });

    modalCloseBtn.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', closeModal);
    
    // Close with Escape key
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && sermonModal.getAttribute('aria-hidden') === 'false') {
            closeModal();
        }
    });

    // ==========================================
    // INTERACTIVE FORM VALIDATION & STATES
    // ==========================================
    const contactForm = document.getElementById('contact-form');
    const formSuccessState = document.getElementById('form-success');
    const resetFormBtn = document.getElementById('reset-form-btn');
    const nameInput = document.getElementById('form-name');
    const emailInput = document.getElementById('form-email');
    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');

    const validateEmail = (email) => {
        const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return re.test(String(email).toLowerCase());
    };

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;

        // Name Validation
        if (nameInput.value.trim().length < 3) {
            nameError.textContent = "El nombre debe tener al menos 3 caracteres.";
            nameInput.style.borderColor = "var(--accent-red)";
            isValid = false;
        } else {
            nameError.textContent = "";
            nameInput.style.borderColor = "var(--border-color)";
        }

        // Email Validation
        if (!validateEmail(emailInput.value.trim())) {
            emailError.textContent = "Por favor introduce un correo válido.";
            emailInput.style.borderColor = "var(--accent-red)";
            isValid = false;
        } else {
            emailError.textContent = "";
            emailInput.style.borderColor = "var(--border-color)";
        }

        if (isValid) {
            // Mock sending data loader effect
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const submitBtnText = submitBtn.querySelector('span');
            submitBtnText.textContent = "Enviando...";
            submitBtn.style.opacity = "0.7";
            submitBtn.disabled = true;

            setTimeout(() => {
                // Transition to success state
                contactForm.style.opacity = "0";
                contactForm.style.pointerEvents = "none";
                
                setTimeout(() => {
                    formSuccessState.setAttribute('aria-hidden', 'false');
                    submitBtnText.textContent = "Enviar Solicitud";
                    submitBtn.style.opacity = "1";
                    submitBtn.disabled = false;
                }, 300);
            }, 1000);
        }
    });

    resetFormBtn.addEventListener('click', () => {
        // Reset inputs
        contactForm.reset();
        nameInput.style.borderColor = "var(--border-color)";
        emailInput.style.borderColor = "var(--border-color)";
        nameError.textContent = "";
        emailError.textContent = "";
        
        // Hide success state & show form
        formSuccessState.setAttribute('aria-hidden', 'true');
        setTimeout(() => {
            contactForm.style.opacity = "1";
            contactForm.style.pointerEvents = "auto";
        }, 300);
    });

    // ==========================================
    // SCROLL SPY ACTIVE NAV LINK
    // ==========================================
    const sections = document.querySelectorAll('section[id]');
    
    const scrollActive = () => {
        const scrollY = window.pageYOffset;

        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 100;
            const sectionId = current.getAttribute('id');
            const link = document.querySelector(`.nav-menu a[href*=${sectionId}]`);

            if (link) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLinks.forEach(l => l.classList.remove('active'));
                    link.classList.add('active');
                }
            }
        });
    };

    window.addEventListener('scroll', scrollActive);
});
