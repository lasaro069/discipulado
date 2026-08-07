// Default seed data for sermons (fallback if not in localStorage)
const getDefaultSermons = () => [
    {
        id: "1",
        title: "Caminando por Fe en Tiempos Inciertos",
        speaker: "Pastor David Gómez",
        date: "02 Ago, 2026",
        tag: "Vida Cristiana",
        category: "vida-cristiana",
        series: "Serie: Colosenses",
        desc: "Pasaje clave: Hebreos 11. Este estudio detalla la naturaleza de la fe salvadora y de qué manera la confianza inquebrantable en las promesas divinas nos da valor en momentos de adversidad terrenal. Se examina la paciencia y visión de los patriarcas.",
        duration: "42 min"
    },
    {
        id: "2",
        title: "La Soberanía de Dios y el Sufrimiento",
        speaker: "Dr. Mateo Rojas",
        date: "26 Jul, 2026",
        tag: "Teología",
        category: "teologia",
        series: "Doctrina",
        desc: "Pasaje clave: Libro de Job. Analizamos las profundas lecciones sobre la soberanía incomprensible de Dios, la futilidad del juicio apresurado y el consuelo definitivo de descansar en el perfecto y sabio carácter de nuestro Creador.",
        duration: "55 min"
    },
    {
        id: "3",
        title: "El Pan de Vida que Sacia el Alma",
        speaker: "Pastor David Gómez",
        date: "19 Jul, 2026",
        tag: "Evangelios",
        category: "evangelios",
        series: "Evangelio de Juan",
        desc: "Pasaje clave: Juan 6:22-59. Jesús se presenta a sí mismo no como un proveedor terrenal de necesidades temporales, sino como el pan espiritual eterno enviado por el Padre, demandando entrega y fe de parte de Sus discípulos.",
        duration: "38 min"
    }
];

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // THEME TOGGLE
    // ==========================================
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    let currentTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', currentTheme);

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', nextTheme);
            localStorage.setItem('theme', nextTheme);
            currentTheme = nextTheme;
        });
    }

    // ==========================================
    // AUTHENTICATION & SESSION MANAGEMENT
    // ==========================================
    const loginForm = document.getElementById('login-form');
    const loginView = document.getElementById('login-view');
    const dashboardView = document.getElementById('dashboard-view');
    const logoutBtn = document.getElementById('logout-btn');
    const loginErrorMsg = document.getElementById('login-error-msg');
    
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');

    function showDashboard() {
        loginView.classList.add('hidden');
        dashboardView.classList.remove('hidden');
        logoutBtn.classList.remove('hidden');
        
        // Initialize dashboard content
        loadSermons();
        renderSermonsTable();
        updateStats();
    }

    function showLogin() {
        loginView.classList.remove('hidden');
        dashboardView.classList.add('hidden');
        logoutBtn.classList.add('hidden');
    }

    // Check session state moved to end of listener

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const username = usernameInput.value.trim();
            const password = passwordInput.value.trim();

            if (username === 'admin' && password === 'admin') {
                sessionStorage.setItem('isAdmin', 'true');
                loginErrorMsg.textContent = '';
                loginForm.reset();
                showDashboard();
            } else {
                loginErrorMsg.textContent = 'Usuario o contraseña incorrectos.';
            }
        });
    }

    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            sessionStorage.removeItem('isAdmin');
            showLogin();
        });
    }

    // ==========================================
    // CRUD DATA OPERATIONS
    // ==========================================
    let sermons = [];

    function loadSermons() {
        const stored = localStorage.getItem('sermons');
        if (!stored) {
            sermons = getDefaultSermons();
            localStorage.setItem('sermons', JSON.stringify(sermons));
        } else {
            sermons = JSON.parse(stored);
        }
    }

    function saveSermons() {
        localStorage.setItem('sermons', JSON.stringify(sermons));
        updateStats();
    }

    // Table render helpers
    const tableBody = document.getElementById('sermons-table-body');
    const statTotal = document.getElementById('stat-total-sermons');
    const statCristiana = document.getElementById('stat-cat-cristiana');
    const statTeologia = document.getElementById('stat-cat-teologia');
    const statEvangelios = document.getElementById('stat-cat-evangelios');

    function updateStats() {
        if (!statTotal) return;
        statTotal.textContent = sermons.length;

        const countCristiana = sermons.filter(s => s.category === 'vida-cristiana').length;
        const countTeologia = sermons.filter(s => s.category === 'teologia').length;
        const countEvangelios = sermons.filter(s => s.category === 'evangelios').length;

        statCristiana.textContent = countCristiana;
        statTeologia.textContent = countTeologia;
        statEvangelios.textContent = countEvangelios;
    }

    function renderSermonsTable() {
        if (!tableBody) return;
        tableBody.innerHTML = '';

        if (sermons.length === 0) {
            tableBody.innerHTML = `
                <tr>
                    <td colspan="5" style="text-align: center; color: var(--text-muted); padding: 3rem 0;">
                        No hay prédicas registradas. Haz clic en "Agregar Prédica" para comenzar.
                    </td>
                </tr>
            `;
            return;
        }

        sermons.forEach(s => {
            const row = document.createElement('tr');
            
            // Format category name for readability
            let friendlyCategory = s.category;
            if (s.category === 'vida-cristiana') friendlyCategory = 'Vida Cristiana';
            else if (s.category === 'teologia') friendlyCategory = 'Teología';
            else if (s.category === 'evangelios') friendlyCategory = 'Evangelios';

            row.innerHTML = `
                <td>
                    <div class="table-sermon-info">
                        <span class="table-title">${s.title}</span>
                        <span class="table-series">${s.series || ''}</span>
                    </div>
                </td>
                <td>
                    <span style="font-weight: 500;">${s.speaker}</span>
                </td>
                <td>
                    <div class="table-meta-cell">
                        <span class="table-date">${s.date}</span>
                        <span class="table-duration">${s.duration}</span>
                    </div>
                </td>
                <td>
                    <span class="tag">${friendlyCategory}</span>
                </td>
                <td>
                    <div class="action-btn-group">
                        <button class="action-btn btn-edit" data-edit-id="${s.id}">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="icon-sm">
                                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                                <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4z"></path>
                            </svg>
                            <span>Editar</span>
                        </button>
                        <button class="action-btn btn-delete" data-delete-id="${s.id}">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="icon-sm">
                                <polyline points="3 6 5 6 21 6"></polyline>
                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                            </svg>
                            <span>Eliminar</span>
                        </button>
                    </div>
                </td>
            `;
            tableBody.appendChild(row);
        });
    }

    // ==========================================
    // MODAL FORM DIALOG MANAGEMENT
    // ==========================================
    const sermonFormModal = document.getElementById('sermon-form-modal');
    const addSermonBtn = document.getElementById('add-sermon-btn');
    const formModalCloseBtn = document.getElementById('form-modal-close-btn');
    const formModalCancelBtn = document.getElementById('form-modal-cancel-btn');
    const sermonFormOverlay = document.getElementById('sermon-form-overlay');
    const sermonCrudForm = document.getElementById('sermon-crud-form');
    const modalFormTitle = document.getElementById('modal-form-title');

    // Input fields references
    const idInput = document.getElementById('crud-id');
    const titleInput = document.getElementById('crud-title');
    const speakerInput = document.getElementById('crud-speaker');
    const seriesInput = document.getElementById('crud-series');
    const dateInput = document.getElementById('crud-date');
    const durationInput = document.getElementById('crud-duration');
    const tagInput = document.getElementById('crud-tag');
    const categorySelect = document.getElementById('crud-category');
    const descTextarea = document.getElementById('crud-desc');

    function openFormModal(sermonId = null) {
        sermonCrudForm.reset();
        
        if (sermonId) {
            // Edit mode
            modalFormTitle.textContent = 'Editar Prédica';
            const s = sermons.find(item => item.id === sermonId);
            if (s) {
                idInput.value = s.id;
                titleInput.value = s.title;
                speakerInput.value = s.speaker;
                seriesInput.value = s.series;
                dateInput.value = s.date;
                durationInput.value = s.duration;
                tagInput.value = s.tag;
                categorySelect.value = s.category;
                descTextarea.value = s.desc;
            }
        } else {
            // Add mode
            modalFormTitle.textContent = 'Agregar Nueva Prédica';
            idInput.value = '';
        }
        
        sermonFormModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeFormModal() {
        sermonFormModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    if (addSermonBtn) {
        addSermonBtn.addEventListener('click', () => openFormModal());
    }

    if (formModalCloseBtn) formModalCloseBtn.addEventListener('click', closeFormModal);
    if (formModalCancelBtn) formModalCancelBtn.addEventListener('click', closeFormModal);
    if (sermonFormOverlay) sermonFormOverlay.addEventListener('click', closeFormModal);

    // Form Submission
    if (sermonCrudForm) {
        sermonCrudForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const id = idInput.value;
            const newSermon = {
                id: id || Date.now().toString(),
                title: titleInput.value.trim(),
                speaker: speakerInput.value.trim(),
                series: seriesInput.value.trim(),
                date: dateInput.value.trim(),
                duration: durationInput.value.trim(),
                tag: tagInput.value.trim(),
                category: categorySelect.value,
                desc: descTextarea.value.trim()
            };

            if (id) {
                // Update
                const index = sermons.findIndex(item => item.id === id);
                if (index !== -1) {
                    sermons[index] = newSermon;
                }
            } else {
                // Create
                sermons.push(newSermon);
            }

            saveSermons();
            renderSermonsTable();
            closeFormModal();
        });
    }

    // Actions delegation for Edit / Delete in table
    if (tableBody) {
        tableBody.addEventListener('click', (e) => {
            const editBtn = e.target.closest('[data-edit-id]');
            const deleteBtn = e.target.closest('[data-delete-id]');

            if (editBtn) {
                const id = editBtn.getAttribute('data-edit-id');
                openFormModal(id);
            } else if (deleteBtn) {
                const id = deleteBtn.getAttribute('data-delete-id');
                const s = sermons.find(item => item.id === id);
                if (s && confirm(`¿Estás seguro de que deseas eliminar la prédica "${s.title}"?`)) {
                    sermons = sermons.filter(item => item.id !== id);
                    saveSermons();
                    renderSermonsTable();
                }
            }
        });
    }

    // Modal ESC close
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && sermonFormModal && sermonFormModal.getAttribute('aria-hidden') === 'false') {
            closeFormModal();
        }
    });

    // Check existing session state (evaluated at the very end of DOMContentLoaded setup)
    if (sessionStorage.getItem('isAdmin') === 'true') {
        showDashboard();
    } else {
        showLogin();
    }
});
