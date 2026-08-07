// Mock data for sermons to dynamically populate modal player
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

const loadSermonsData = () => {
    let sermons = localStorage.getItem('sermons');
    if (!sermons) {
        sermons = getDefaultSermons();
        localStorage.setItem('sermons', JSON.stringify(sermons));
    } else {
        sermons = JSON.parse(sermons);
    }
    const dataMap = {};
    sermons.forEach(s => {
        dataMap[s.id] = s;
    });
    return dataMap;
};

let sermonsData = loadSermonsData();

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
    // DYNAMIC SERMONS RENDER
    // ==========================================
    const sermonsGrid = document.getElementById('sermons-grid');

    const renderSermonsGrid = () => {
        if (!sermonsGrid) return;
        sermonsGrid.innerHTML = '';
        
        Object.values(sermonsData).forEach(s => {
            const card = document.createElement('article');
            card.className = 'sermon-card';
            card.setAttribute('data-category', s.category);
            
            card.innerHTML = `
                <div class="sermon-img-wrapper">
                    <div class="sermon-badge-overlay">${s.series || ''}</div>
                    <button class="play-overlay-btn" data-sermon="${s.id}" aria-label="Escuchar prédica">
                        <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
                    </button>
                </div>
                <div class="sermon-body">
                    <div class="sermon-meta">
                        <span class="sermon-tag-lbl">${s.tag}</span>
                        <span class="sermon-date">${s.date}</span>
                    </div>
                    <h3 class="sermon-title">${s.title}</h3>
                    <p class="sermon-desc">${s.desc}</p>
                    <div class="sermon-footer">
                        <span class="sermon-speaker">${s.speaker}</span>
                        <span class="sermon-duration">
                            <svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <circle cx="12" cy="12" r="10"></circle>
                                <polyline points="12 6 12 12 16 14"></polyline>
                            </svg> ${s.duration}
                        </span>
                    </div>
                </div>
            `;
            sermonsGrid.appendChild(card);
        });
    };

    renderSermonsGrid();

    // ==========================================
    // SERMONS CATEGORY FILTER
    // ==========================================
    const filterButtons = document.querySelectorAll('.filter-btn');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from other buttons
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');
            const sermonCards = document.querySelectorAll('.sermon-card');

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

    // Use event delegation for play buttons
    document.addEventListener('click', (e) => {
        const playBtn = e.target.closest('[data-sermon]');
        if (playBtn) {
            const sermonId = playBtn.getAttribute('data-sermon');
            openModal(sermonId);
        }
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

    // ==========================================
    // BIBLE READER INTERACTIVE LOGIC
    // ==========================================
    const bibleNavBtn = document.getElementById('bible-nav-link');
    const bibleHeaderBtn = document.getElementById('bible-header-btn');
    const bibleModal = document.getElementById('bible-modal');
    const bibleModalCloseBtn = document.getElementById('bible-modal-close-btn');
    const bibleModalOverlay = document.getElementById('bible-modal-overlay');
    
    const bibleBookSelect = document.getElementById('bible-book-select');
    const bibleChapterSelect = document.getElementById('bible-chapter-select');
    const bibleSearchInput = document.getElementById('bible-search-input');
    const bibleSearchBtn = document.getElementById('bible-search-btn');
    const bibleBackToReader = document.getElementById('bible-back-to-reader');
    
    const bibleVersesContainer = document.getElementById('bible-verses-container');
    const bibleSearchResultsContainer = document.getElementById('bible-search-results-container');
    const bibleReaderView = document.getElementById('bible-reader-view');
    const bibleSearchView = document.getElementById('bible-search-view');
    
    const bibleCurrentTitle = document.getElementById('bible-current-title');
    const bibleLoadingIndicator = document.getElementById('bible-loading-indicator');
    const biblePrevChapterBtn = document.getElementById('bible-prev-chapter-btn');
    const bibleNextChapterBtn = document.getElementById('bible-next-chapter-btn');
    const searchResultsMeta = document.getElementById('search-results-meta');

    let bibleXmlDoc = null;
    let booksData = []; // Array of { number, name, chaptersCount, node }

    // Open/Close bible modal
    const openBibleModal = () => {
        bibleModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        
        // Load XML if not loaded
        if (!bibleXmlDoc) {
            loadBibleXml();
        }
    };

    const closeBibleModal = () => {
        bibleModal.setAttribute('aria-hidden', 'true');
        if (!navMenu.classList.contains('open')) {
            document.body.style.overflow = '';
        }
    };

    if (bibleNavBtn) {
        bibleNavBtn.addEventListener('click', (e) => {
            e.preventDefault();
            openBibleModal();
        });
    }

    if (bibleHeaderBtn) {
        bibleHeaderBtn.addEventListener('click', openBibleModal);
    }
    
    if (bibleModalCloseBtn) {
        bibleModalCloseBtn.addEventListener('click', closeBibleModal);
    }
    
    if (bibleModalOverlay) {
        bibleModalOverlay.addEventListener('click', closeBibleModal);
    }

    // Fetch and parse the XML Bible
    const loadBibleXml = async () => {
        try {
            bibleLoadingIndicator.style.display = 'flex';
            bibleReaderView.classList.add('hidden');
            bibleSearchView.classList.add('hidden');

            const response = await fetch('Reina-Valera-1960.xml');
            if (!response.ok) {
                throw new Error('No se pudo cargar el archivo XML de la Biblia.');
            }
            const text = await response.text();
            
            const parser = new DOMParser();
            bibleXmlDoc = parser.parseFromString(text, 'application/xml');
            
            // Check for parsing errors
            const parserError = bibleXmlDoc.querySelector('parsererror');
            if (parserError) {
                throw new Error('Error al parsear el XML de la Biblia.');
            }

            // Extract books info
            const bookNodes = bibleXmlDoc.querySelectorAll('BIBLEBOOK');
            booksData = Array.from(bookNodes).map(node => {
                const chapters = node.querySelectorAll('CHAPTER');
                return {
                    number: parseInt(node.getAttribute('bnumber')),
                    name: node.getAttribute('bname'),
                    chaptersCount: chapters.length,
                    node: node
                };
            });

            // Populate Book selector
            bibleBookSelect.innerHTML = '';
            booksData.forEach(book => {
                const option = document.createElement('option');
                option.value = book.number;
                option.textContent = book.name;
                bibleBookSelect.appendChild(option);
            });

            // Select Genesis (book 1) by default
            bibleBookSelect.value = 1;
            updateChaptersSelect(1);
            bibleChapterSelect.value = 1;
            
            // Render Genesis 1
            renderChapter(1, 1);

            // Hide loading indicator
            bibleLoadingIndicator.style.display = 'none';
            bibleReaderView.classList.remove('hidden');
        } catch (error) {
            console.error(error);
            bibleLoadingIndicator.innerHTML = `
                <svg viewBox="0 0 24 24" fill="none" stroke="var(--accent-red)" stroke-width="2" style="width: 48px; height: 48px; margin: 0 auto;">
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="12" y1="8" x2="12" y2="12"></line>
                    <line x1="12" y1="16" x2="12.01" y2="16"></line>
                </svg>
                <p style="color: var(--accent-red); font-weight: 600; margin-top: 1rem;">Error al cargar la Biblia.</p>
                <p style="font-size: 0.9rem;">${error.message}</p>
                <button class="btn btn-secondary btn-sm" id="bible-retry-btn" style="margin-top: 1rem;">Reintentar</button>
            `;
            const retryBtn = document.getElementById('bible-retry-btn');
            if (retryBtn) {
                retryBtn.addEventListener('click', loadBibleXml);
            }
        }
    };

    // Update chapters select dropdown
    const updateChaptersSelect = (bookNum) => {
        const book = booksData.find(b => b.number === parseInt(bookNum));
        if (!book) return;

        bibleChapterSelect.innerHTML = '';
        for (let i = 1; i <= book.chaptersCount; i++) {
            const option = document.createElement('option');
            option.value = i;
            option.textContent = `Capítulo ${i}`;
            bibleChapterSelect.appendChild(option);
        }
    };

    // Render selected chapter
    const renderChapter = (bookNum, chapterNum) => {
        if (!bibleXmlDoc) return;

        bookNum = parseInt(bookNum);
        chapterNum = parseInt(chapterNum);

        const book = booksData.find(b => b.number === bookNum);
        if (!book) return;

        const chapterNode = book.node.querySelector(`CHAPTER[cnumber="${chapterNum}"]`);
        if (!chapterNode) return;

        // Clear search view, show reader
        bibleSearchView.classList.add('hidden');
        bibleReaderView.classList.remove('hidden');

        bibleCurrentTitle.textContent = `${book.name} ${chapterNum}`;

        bibleVersesContainer.innerHTML = '';
        const verseNodes = chapterNode.querySelectorAll('VERS');
        
        verseNodes.forEach(verse => {
            const vnum = verse.getAttribute('vnumber');
            const vtext = verse.textContent;

            const block = document.createElement('span');
            block.className = 'verse-block';
            block.id = `v-${bookNum}-${chapterNum}-${vnum}`;
            block.innerHTML = `<span class="verse-num">${vnum}</span><span class="verse-text">${vtext}</span> `;
            bibleVersesContainer.appendChild(block);
        });

        // Update footer buttons state
        updateNavigationButtons(bookNum, chapterNum);

        // Scroll reader body to top
        document.querySelector('.bible-modal-body').scrollTop = 0;
    };

    const updateNavigationButtons = (bookNum, chapterNum) => {
        // Prev button state
        if (bookNum === 1 && chapterNum === 1) {
            biblePrevChapterBtn.disabled = true;
            biblePrevChapterBtn.style.opacity = '0.5';
        } else {
            biblePrevChapterBtn.disabled = false;
            biblePrevChapterBtn.style.opacity = '1';
        }

        // Next button state
        const lastBook = booksData[booksData.length - 1];
        if (bookNum === lastBook.number && chapterNum === lastBook.chaptersCount) {
            bibleNextChapterBtn.disabled = true;
            bibleNextChapterBtn.style.opacity = '0.5';
        } else {
            bibleNextChapterBtn.disabled = false;
            bibleNextChapterBtn.style.opacity = '1';
        }
    };

    // Listeners for selectors
    bibleBookSelect.addEventListener('change', (e) => {
        const bookNum = e.target.value;
        updateChaptersSelect(bookNum);
        renderChapter(bookNum, 1);
    });

    bibleChapterSelect.addEventListener('change', (e) => {
        const bookNum = bibleBookSelect.value;
        const chapterNum = e.target.value;
        renderChapter(bookNum, chapterNum);
    });

    // Prev / Next Chapter Handlers
    biblePrevChapterBtn.addEventListener('click', () => {
        let bookNum = parseInt(bibleBookSelect.value);
        let chapterNum = parseInt(bibleChapterSelect.value);

        if (chapterNum > 1) {
            chapterNum--;
        } else if (bookNum > 1) {
            bookNum--;
            const prevBook = booksData.find(b => b.number === bookNum);
            chapterNum = prevBook.chaptersCount;
            bibleBookSelect.value = bookNum;
            updateChaptersSelect(bookNum);
        } else {
            return; // Start of Bible
        }

        bibleChapterSelect.value = chapterNum;
        renderChapter(bookNum, chapterNum);
    });

    bibleNextChapterBtn.addEventListener('click', () => {
        let bookNum = parseInt(bibleBookSelect.value);
        let chapterNum = parseInt(bibleChapterSelect.value);

        const currentBook = booksData.find(b => b.number === bookNum);

        if (chapterNum < currentBook.chaptersCount) {
            chapterNum++;
        } else if (bookNum < booksData.length) {
            bookNum++;
            chapterNum = 1;
            bibleBookSelect.value = bookNum;
            updateChaptersSelect(bookNum);
        } else {
            return; // End of Bible
        }

        bibleChapterSelect.value = chapterNum;
        renderChapter(bookNum, chapterNum);
    });

    // Search Feature
    const performSearch = () => {
        const query = bibleSearchInput.value.trim();
        if (query.length < 3) {
            alert('Por favor introduce una palabra de al menos 3 caracteres.');
            return;
        }

        if (!bibleXmlDoc) return;

        bibleReaderView.classList.add('hidden');
        bibleSearchView.classList.remove('hidden');
        bibleSearchResultsContainer.innerHTML = '';
        searchResultsMeta.textContent = 'Buscando...';

        const results = [];
        const queryRegExp = new RegExp(`(${query})`, 'gi');

        // Loop over all books, chapters, verses
        booksData.forEach(book => {
            const chapterNodes = book.node.querySelectorAll('CHAPTER');
            chapterNodes.forEach(chapter => {
                const cnum = chapter.getAttribute('cnumber');
                const verseNodes = chapter.querySelectorAll('VERS');
                verseNodes.forEach(verse => {
                    const vnum = verse.getAttribute('vnumber');
                    const vtext = verse.textContent;

                    if (vtext.toLowerCase().includes(query.toLowerCase())) {
                        results.push({
                            bookNum: book.number,
                            bookName: book.name,
                            chapterNum: cnum,
                            verseNum: vnum,
                            text: vtext
                        });
                    }
                });
            });
        });

        searchResultsMeta.textContent = `Se encontraron ${results.length} resultados para "${query}".`;

        if (results.length === 0) {
            bibleSearchResultsContainer.innerHTML = '<div style="text-align: center; padding: 2rem; color: var(--text-muted);">No se encontraron coincidencias.</div>';
            return;
        }

        // Limit to first 200 matches for performance
        const displayedResults = results.slice(0, 200);
        if (results.length > 200) {
            searchResultsMeta.textContent += ' Mostrando los primeros 200 resultados.';
        }

        displayedResults.forEach(res => {
            const item = document.createElement('div');
            item.className = 'search-result-item';
            
            // Highlight search query
            const highlightedText = res.text.replace(queryRegExp, '<mark>$1</mark>');

            item.innerHTML = `
                <span class="result-ref">${res.bookName} ${res.chapterNum}:${res.verseNum}</span>
                <p class="result-text">${highlightedText}</p>
            `;

            // Clicking search result navigates to it
            item.addEventListener('click', () => {
                bibleBookSelect.value = res.bookNum;
                updateChaptersSelect(res.bookNum);
                bibleChapterSelect.value = res.chapterNum;
                renderChapter(res.bookNum, res.chapterNum);
                
                // Highlight and scroll to specific verse
                setTimeout(() => {
                    const verseEl = document.getElementById(`v-${res.bookNum}-${res.chapterNum}-${res.verseNum}`);
                    if (verseEl) {
                        verseEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        // Add temporary pulse animation
                        verseEl.style.backgroundColor = 'rgba(var(--primary-color-rgb), 0.15)';
                        verseEl.style.borderRadius = '4px';
                        verseEl.style.padding = '0.2rem';
                        setTimeout(() => {
                            verseEl.style.backgroundColor = 'transparent';
                            verseEl.style.transition = 'background-color 2s ease';
                        }, 3000);
                    }
                }, 300);
            });

            bibleSearchResultsContainer.appendChild(item);
        });

        // Scroll search view to top
        document.querySelector('.bible-modal-body').scrollTop = 0;
    };

    // Search events
    bibleSearchBtn.addEventListener('click', performSearch);
    bibleSearchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });

    bibleBackToReader.addEventListener('click', () => {
        bibleSearchView.classList.add('hidden');
        bibleReaderView.classList.remove('hidden');
    });

    // Close on ESC key
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && bibleModal.getAttribute('aria-hidden') === 'false') {
            closeBibleModal();
        }
    });
});
