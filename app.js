const DATA = {
    years: ['2020', '2023', '2024', '2025', '2026'],
    genres: [
        'Hip-Hop', 'Rap', 'Trap', 'Dark Trap', 'Ambient', 'Lo-Fi', 
        'Phonk', 'Wave', 'Synthwave', 'Cyberpunk', 'Industrial', 
        'Techno', 'House', 'Trance', 'Dubstep', 'Drum & Bass', 
        'Acoustic', 'Post-Rock', 'Cinematic'
    ],
    tracks: [],
    posts: [] 
};

// Расширенный пак эмодзи
const AVAILABLE_EMOJIS = [
    '🔥', '❤️', '⚡️', '🤯', '💩', '👎', '🤮', '🤡', '👽', '👻', '👀', '💯', '🤬', '💀', '🥶', '🤘', '🚀',
    '😍', '😂', '😭', '🥺', '😡', '🤔', '🙌', '👏', '🤝', '🥂', '🍻', '🍷', '🏆', '🥇', '🎯', '🧩'
];

const translations = {
    en: {
        navHome: "Home", navTracks: "Lab Tracks", navYears: "Years", navGenres: "Genres", navSocial: "Social", navAdmin: "Lab Control",
        btnTheme: "Theme", heroSub: "Sonic Architecture",
        heroDesc: "Digital laboratory for modern soundscapes. Experience the audio.",
        btnEnter: "Enter The Lab", titleTracks: "All Lab Tracks", subTracks: "Complete archive of audio experiments.",
        titleYears: "Browse by Year", titleGenres: "Browse by Genre", titleAdmin: "Control Center",
        btnExit: "Exit Security Mode", dropAudio: "🎵 Drop AUDIO", dropCover: "🖼️ Drop COVER (1:1)",
        placeholderTitle: "Track Title", btnUpload: "Initialize Upload", titleSocial: "Connect",
        socialMyMusic: "My Music", socialOtherMusic: "Other Music", lockdownMsg: "Multiple unauthorized attempts detected.",
        emptyArchive: "Archive empty.", errSquare: "Cover must be a 1:1 square.", errSize: "Max resolution is 4000x4000px.",
        feedTitle: "Transmission Log", titleUploadFeed: "Upload to Feed", dropMedia: "📸 Drop Media",
        placeholderPost: "Transmission text...", btnPost: "Publish Log", titleUploadTrack: "Upload Track",
        emptyFeed: "No transmissions yet.", tgPromo: "Like the track? Download it here:"
    },
    ru: {
        navHome: "Главная", navTracks: "Все треки", navYears: "Года", navGenres: "Жанры", navSocial: "Ссылки", navAdmin: "Управление",
        btnTheme: "Тема", heroSub: "Звуковая архитектура",
        heroDesc: "Цифровая лаборатория современного звука. Почувствуй это.",
        btnEnter: "Войти в Лабораторию", titleTracks: "Все треки", subTracks: "Полный архив экспериментов.",
        titleYears: "По годам", titleGenres: "По жанрам", titleAdmin: "Панель Управления",
        btnExit: "Выйти из режима", dropAudio: "🎵 Аудио", dropCover: "🖼️ Обложка (1:1)",
        placeholderTitle: "Название трека", btnUpload: "Загрузить Трек", titleSocial: "Связь",
        socialMyMusic: "Моя музыка", socialOtherMusic: "Разная музыка", lockdownMsg: "Обнаружены несанкционированные попытки.",
        emptyArchive: "Архив пуст.", errSquare: "Обложка должна быть 1:1.", errSize: "Максимум 4000x4000px.",
        feedTitle: "Лента историй", titleUploadFeed: "Загрузить в Ленту", dropMedia: "📸 Видео или Фото",
        placeholderPost: "Текст поста...", btnPost: "Опубликовать", titleUploadTrack: "Загрузить Трек",
        emptyFeed: "В ленте пусто.", tgPromo: "Понравился трек? Скачать его можешь тут:"
    },
    uk: {
        navHome: "Головна", navTracks: "Всі треки", navYears: "Роки", navGenres: "Жанри", navSocial: "Посилання", navAdmin: "Керування",
        btnTheme: "Тема", heroSub: "Звукова архітектура",
        heroDesc: "Цифрова лабораторія сучасного звуку. Відчуй це.",
        btnEnter: "Увійти до Лабораторії", titleTracks: "Всі треки", subTracks: "Повний архів експериментів.",
        titleYears: "За роками", titleGenres: "За жанрами", titleAdmin: "Панель Керування",
        btnExit: "Вийти з режиму", dropAudio: "🎵 Аудіо", dropCover: "🖼️ Обкладинка (1:1)",
        placeholderTitle: "Назва треку", btnUpload: "Завантажити Трек", titleSocial: "Зв'язок",
        socialMyMusic: "Моя музика", socialOtherMusic: "Різна музика", lockdownMsg: "Виявлено несанкціоновані спроби.",
        emptyArchive: "Архів порожній.", errSquare: "Обкладинка має бути 1:1.", errSize: "Максимум 4000x4000px.",
        feedTitle: "Стрічка історій", titleUploadFeed: "Завантажити у Стрічку", dropMedia: "📸 Медіа",
        placeholderPost: "Текст посту...", btnPost: "Опублікувати", titleUploadTrack: "Завантажити Трек",
        emptyFeed: "У стрічці порожньо.", tgPromo: "Сподобався трек? Завантажити можеш тут:"
    }
};

let currentLang = localStorage.getItem('rythen_lang') || 'en';

function applyLanguage(lang) {
    if(!translations[lang]) lang = 'en';
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) el.textContent = translations[lang][key];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (translations[lang][key]) el.placeholder = translations[lang][key];
    });
    document.getElementById('lang-toggle').textContent = lang.toUpperCase();
    renderAllGrids(); 
    renderFeed();
}

let isAdmin = false; 
const SECRET_CODES = [110, 101, 104, 116, 121, 114]; 

function checkPassword(input) {
    if (!input || input.length !== SECRET_CODES.length) return false;
    for (let i = 0; i < input.length; i++) {
        if (input.charCodeAt(i) !== SECRET_CODES[SECRET_CODES.length - 1 - i]) return false;
    }
    return true;
}

document.addEventListener('DOMContentLoaded', () => {
    checkLockdownStatus();
    initSoftAura(); 
    initNavigation();
    initThemeToggle();
    
    document.getElementById('lang-toggle').addEventListener('click', () => {
        currentLang = currentLang === 'en' ? 'ru' : 'en';
        localStorage.setItem('rythen_lang', currentLang);
        applyLanguage(currentLang);
    });
    applyLanguage(currentLang);

    initSecuritySystem();
    initPostUploadForm();
    initUploadForm();
    initFilters();
    renderAllGrids();
    renderFeed();
    initPlayerControls();
    
    window.addEventListener('resize', resizeEQ);
});

// ПЛАВНАЯ АУРА КУРСОВА
function initSoftAura() {
    const aura = document.querySelector('.cursor-aura');
    let mouseX = window.innerWidth / 2, mouseY = window.innerHeight / 2;
    let auraX = mouseX, auraY = mouseY;
    window.addEventListener('mousemove', (e) => { mouseX = e.clientX; mouseY = e.clientY; });
    function animateAura() {
        auraX += (mouseX - auraX) * 0.08;
        auraY += (mouseY - auraY) * 0.08;
        aura.style.transform = `translate(calc(${auraX}px - 50%), calc(${auraY}px - 50%))`;
        requestAnimationFrame(animateAura);
    }
    animateAura();
}

function checkLockdownStatus() {
    if (localStorage.getItem('rythen_lockdown') === 'true') {
        document.getElementById('lockdown-screen').classList.remove('hidden');
    }
}

// ==========================================
// БЕЗОПАСНОСТЬ И УСТРАНЕНИЕ БАГА КРЕСТИКА
// ==========================================
function initSecuritySystem() {
    const logo = document.getElementById('logo-trigger');
    const lockdownTrigger = document.getElementById('lockdown-trigger');
    const btnExit = document.getElementById('btn-exit-admin');
    
    logo.addEventListener('dblclick', (e) => {
        if (!e.altKey) return; 
        if (isAdmin) {
            document.body.classList.add('lab-unlocked');
            document.querySelector('.nav-admin-tab').click();
            return;
        }

        const pwd = prompt('/// ACCESS. ENTER KEY:');
        if (checkPassword(pwd)) {
            isAdmin = true;
            localStorage.setItem('rythen_fails', '0'); 
            document.body.classList.add('admin-mode');
            document.body.classList.add('lab-unlocked');
            document.querySelector('.nav-admin-tab').click();
            
            // ПЕРЕРИСОВКА: Добавляем крестики
            renderAllGrids(); 
            renderFeed(); 
        } else if (pwd !== null) {
            let fails = parseInt(localStorage.getItem('rythen_fails') || '0') + 1;
            localStorage.setItem('rythen_fails', fails.toString());
            if (fails >= 3) {
                localStorage.setItem('rythen_lockdown', 'true');
                document.getElementById('lockdown-screen').classList.remove('hidden');
            } else alert(`Warning. Attempts left: ${3 - fails}`);
        }
    });

    btnExit.addEventListener('click', () => {
        isAdmin = false; 
        document.body.classList.remove('admin-mode');
        document.querySelector('[data-target="page-tracks"]').click(); 
        
        // ПЕРЕРИСОВКА: Физически удаляем крестики из HTML
        renderAllGrids(); 
        renderFeed(); 
    });

    lockdownTrigger.addEventListener('dblclick', (e) => {
        if (!e.altKey) return;
        const resetCode = prompt('ENTER OVERRIDE CODE:');
        if (resetCode === 'RESET_LAB') {
            localStorage.removeItem('rythen_lockdown');
            localStorage.setItem('rythen_fails', '0');
            document.getElementById('lockdown-screen').classList.add('hidden');
        }
    });
}

function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const pages = document.querySelectorAll('.page');
    const btnEnterLab = document.getElementById('btn-enter-lab');

    function switchPage(targetId, activeNav) {
        if (targetId === 'page-home') document.body.classList.remove('lab-unlocked');
        else document.body.classList.add('lab-unlocked');

        navItems.forEach(nav => nav.classList.remove('active'));
        pages.forEach(page => page.classList.remove('active'));
        if (activeNav) activeNav.classList.add('active');
        document.getElementById(targetId).classList.add('active');
    }

    navItems.forEach(item => { item.addEventListener('click', () => switchPage(item.getAttribute('data-target'), item)); });
    
    btnEnterLab.addEventListener('click', () => {
        document.body.classList.add('lab-unlocked');
        switchPage('page-tracks', document.querySelector('[data-target="page-tracks"]'));
    });
}

function initThemeToggle() {
    document.getElementById('theme-toggle').addEventListener('click', () => {
        document.body.classList.toggle('light-theme');
    });
}

// ЛЕНТА И КАСТОМНОЕ ВИДЕО
let currentFeedMedia = null;
let currentFeedMediaType = null;

function initPostUploadForm() {
    const dropFeed = document.getElementById('drop-zone-feed');
    const inputFeed = document.getElementById('file-feed');
    const btnPost = document.getElementById('btn-post');
    const feedText = document.getElementById('feed-text');
    const feedProgress = document.getElementById('feed-progress');
    const feedProgressFill = document.getElementById('feed-progress-fill');

    dropFeed.addEventListener('click', () => inputFeed.click());
    dropFeed.addEventListener('dragover', (e) => { e.preventDefault(); dropFeed.style.borderColor = "var(--text-main)"; });
    dropFeed.addEventListener('dragleave', () => dropFeed.style.borderColor = "var(--glass-border)");
    dropFeed.addEventListener('drop', (e) => { e.preventDefault(); dropFeed.style.borderColor = "var(--glass-border)"; if (e.dataTransfer.files.length) handleFeedFile(e.dataTransfer.files[0]); });
    inputFeed.addEventListener('change', (e) => { if (e.target.files.length) handleFeedFile(e.target.files[0]); });

    function handleFeedFile(file) {
        if (file.type.startsWith('video/')) currentFeedMediaType = 'video';
        else if (file.type.startsWith('image/')) currentFeedMediaType = 'image';
        else return alert('Video or Image required.');
        if (file.size > 100 * 1024 * 1024) return alert('File is too large for local memory (Max 100MB).');
        
        currentFeedMedia = file;
        dropFeed.innerHTML = `<p style="color: var(--text-main); font-weight: 500;">📎 ${file.name}</p>`;
    }

    btnPost.addEventListener('click', () => {
        const text = feedText.value;
        if (!currentFeedMedia && !text) return alert("Please add media or text to publish!");

        btnPost.disabled = true;
        feedProgress.classList.remove('hidden');
        
        let progress = 0;
        const interval = setInterval(() => {
            progress += 25;
            feedProgressFill.style.width = `${progress}%`;
            
            if (progress >= 100) {
                clearInterval(interval);
                try {
                    let mediaURL = currentFeedMedia ? URL.createObjectURL(currentFeedMedia) : null;
                    DATA.posts.unshift({
                        id: Date.now(), type: currentFeedMediaType, src: mediaURL, text: text, reactions: {}
                    });

                    setTimeout(() => {
                        feedProgress.classList.add('hidden');
                        feedProgressFill.style.width = '0%';
                        dropFeed.innerHTML = `<p>${translations[currentLang].dropMedia}</p>`;
                        feedText.value = ''; currentFeedMedia = null; currentFeedMediaType = null;
                        renderFeed();
                        alert("Published successfully!");
                    }, 300);
                } catch(e) {
                    alert("Error processing file. Memory might be full.");
                    feedProgress.classList.add('hidden');
                    feedProgressFill.style.width = '0%';
                } finally {
                    btnPost.disabled = false;
                }
            }
        }, 150);
    });
}

function formatTime(seconds) {
    if (isNaN(seconds)) return "0:00";
    const m = Math.floor(seconds / 60), s = Math.floor(seconds % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
}

window.deletePost = function(id, event) {
    if (event) event.stopPropagation();
    if (confirm('Delete transmission log?')) {
        DATA.posts = DATA.posts.filter(p => p.id !== id);
        renderFeed();
    }
};

function renderFeed() {
    const container = document.getElementById('feed-grid');
    if (!container) return;
    container.innerHTML = '';
    
    if (DATA.posts.length === 0) {
        container.innerHTML = `<p style="text-align: center; color: var(--text-muted);">${translations[currentLang].emptyFeed}</p>`;
        return;
    }

    DATA.posts.forEach(post => {
        const postEl = document.createElement('div');
        postEl.className = 'feed-post';
        
        // Крестик генерируется только если isAdmin === true
        const deleteHTML = isAdmin ? `<button class="btn-delete" title="Delete Post" onclick="deletePost(${post.id}, event)">✕</button>` : '';
        
        let mediaHTML = '';
        if (post.src) {
            if (post.type === 'video') {
                mediaHTML = `
                    <div class="post-media-container" id="video-container-${post.id}">
                        <video id="video-${post.id}" src="${post.src}" preload="metadata"></video>
                        <div class="vid-overlay" id="vid-overlay-${post.id}">
                            <div style="display:flex; justify-content:flex-end;"></div>
                            <div class="vid-center-play" id="play-center-${post.id}">
                                <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
                            </div>
                            <div class="vid-bottom-bar">
                                <div class="vid-time" id="vid-time-${post.id}">0:00</div>
                                <div class="vid-progress-bg" id="vid-prog-bg-${post.id}">
                                    <div class="vid-progress-fill" id="vid-prog-fill-${post.id}"></div>
                                </div>
                            </div>
                        </div>
                    </div>`;
            } else if (post.type === 'image') {
                mediaHTML = `<div class="post-media-container"><img src="${post.src}"></div>`;
            }
        }

        let textHTML = post.text ? `<div class="post-text">${post.text}</div>` : '';

        let reactionsHTML = '<div class="reactions-wrapper"><div class="post-reactions" id="react-list-' + post.id + '">';
        for (let emoji in post.reactions) {
            if(post.reactions[emoji] > 0) {
                reactionsHTML += `<button class="reaction-btn active" onclick="toggleReaction(${post.id}, '${emoji}')">${emoji} <span class="count">${post.reactions[emoji]}</span></button>`;
            }
        }
        let pickerOptions = AVAILABLE_EMOJIS.map(e => `<div class="emoji-option" onclick="toggleReaction(${post.id}, '${e}'); closePicker(${post.id})">${e}</div>`).join('');
        reactionsHTML += `</div><button class="btn-add-reaction" onclick="togglePicker(${post.id})">➕</button><div class="emoji-picker-panel" id="picker-${post.id}">${pickerOptions}</div></div>`;

        postEl.innerHTML = deleteHTML + mediaHTML + textHTML + reactionsHTML;
        container.appendChild(postEl);

        if (post.type === 'video') {
            setTimeout(() => {
                const vid = document.getElementById(`video-${post.id}`);
                const btnCenter = document.getElementById(`play-center-${post.id}`);
                const progBg = document.getElementById(`vid-prog-bg-${post.id}`);
                const progFill = document.getElementById(`vid-prog-fill-${post.id}`);
                const timeEl = document.getElementById(`vid-time-${post.id}`);
                const overlay = document.getElementById(`vid-overlay-${post.id}`);

                if(vid && btnCenter) {
                    const togglePlay = () => {
                        if (vid.paused) { 
                            vid.play(); 
                            btnCenter.innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>`;
                            overlay.classList.remove('paused');
                        } else { 
                            vid.pause(); 
                            btnCenter.innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>`;
                            overlay.classList.add('paused');
                        }
                    };
                    btnCenter.onclick = togglePlay;
                    vid.onclick = togglePlay; 

                    vid.onended = () => {
                        btnCenter.innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>`;
                        progFill.style.width = '0%';
                        overlay.classList.add('paused');
                    };
                    vid.ontimeupdate = () => {
                        if (vid.duration) {
                            progFill.style.width = `${(vid.currentTime / vid.duration) * 100}%`;
                            timeEl.textContent = formatTime(vid.currentTime);
                        }
                    };
                    progBg.onclick = (e) => {
                        e.stopPropagation();
                        const rect = progBg.getBoundingClientRect();
                        vid.currentTime = ((e.clientX - rect.left) / rect.width) * vid.duration;
                    };
                }
            }, 10);
        }
    });
}

// Реакции (локальные)
window.togglePicker = function(postId) {
    const picker = document.getElementById(`picker-${postId}`);
    document.querySelectorAll('.emoji-picker-panel').forEach(p => { if(p !== picker) p.classList.remove('visible'); });
    picker.classList.toggle('visible');
};
window.closePicker = function(postId) { document.getElementById(`picker-${postId}`).classList.remove('visible'); };
window.toggleReaction = function(postId, emoji) {
    const post = DATA.posts.find(p => p.id === postId);
    if(!post.reactions) post.reactions = {};
    if(!post.reactions[emoji]) post.reactions[emoji] = 0;
    
    if (post.reactions[emoji] % 2 === 0) post.reactions[emoji]++; 
    else { post.reactions[emoji]--; if(post.reactions[emoji] === 0) delete post.reactions[emoji]; }
    renderFeed(); 
};
document.addEventListener('click', (e) => {
    if (!e.target.closest('.reactions-wrapper')) { document.querySelectorAll('.emoji-picker-panel').forEach(p => p.classList.remove('visible')); }
});


// ТРЕКИ 
let currentAudioFile = null, currentCoverFile = null;

function initUploadForm() {
    const dropAudio = document.getElementById('drop-zone-audio');
    const inputAudio = document.getElementById('file-audio');
    const dropCover = document.getElementById('drop-zone-cover');
    const inputCover = document.getElementById('file-cover');
    const selectYear = document.getElementById('track-year');
    const selectGenre = document.getElementById('track-genre');
    const btnUpload = document.getElementById('btn-upload');

    DATA.years.forEach(y => selectYear.add(new Option(y, y)));
    DATA.genres.forEach(g => selectGenre.add(new Option(g, g)));

    dropAudio.addEventListener('click', () => inputAudio.click());
    dropAudio.addEventListener('dragover', (e) => { e.preventDefault(); dropAudio.style.borderColor = "var(--text-main)"; });
    dropAudio.addEventListener('dragleave', () => dropAudio.style.borderColor = "var(--glass-border)");
    dropAudio.addEventListener('drop', (e) => { e.preventDefault(); dropAudio.style.borderColor = "var(--glass-border)"; if (e.dataTransfer.files.length) handleAudioFile(e.dataTransfer.files[0]); });
    inputAudio.addEventListener('change', (e) => { if (e.target.files.length) handleAudioFile(e.target.files[0]); });

    function handleAudioFile(file) {
        if (!file.type.startsWith('audio/')) return alert('Audio required.');
        if (file.size > 50 * 1024 * 1024) return alert('Audio file is too large for local memory (Max 50MB).');

        currentAudioFile = file;
        dropAudio.innerHTML = `<p style="color: var(--text-main); font-weight: 500;">${file.name}</p>`;
        if (!document.getElementById('track-title').value) document.getElementById('track-title').value = file.name.replace(/\.[^/.]+$/, "");
    }

    dropCover.addEventListener('click', () => inputCover.click());
    dropCover.addEventListener('dragover', (e) => { e.preventDefault(); dropCover.style.borderColor = "var(--text-main)"; });
    dropCover.addEventListener('dragleave', () => dropCover.style.borderColor = "var(--glass-border)");
    dropCover.addEventListener('drop', (e) => { e.preventDefault(); dropCover.style.borderColor = "var(--glass-border)"; if (e.dataTransfer.files.length) handleCoverFile(e.dataTransfer.files[0]); });
    inputCover.addEventListener('change', (e) => { if (e.target.files.length) handleCoverFile(e.target.files[0]); });

    function handleCoverFile(file) {
        if (!file.type.startsWith('image/')) return alert('Image required.');
        const img = new Image();
        img.onload = function() {
            if (this.width !== this.height) return alert(translations[currentLang].errSquare);
            if (this.width > 4000 || this.height > 4000) return alert(translations[currentLang].errSize);
            currentCoverFile = file;
            const imgURL = URL.createObjectURL(file);
            dropCover.innerHTML = `<img src="${imgURL}" style="max-height: 60px; border-radius: 6px;">`;
        };
        img.src = URL.createObjectURL(file);
    }

    btnUpload.addEventListener('click', () => {
        const title = document.getElementById('track-title').value;
        if (!currentAudioFile) return alert("Please select an audio file!");
        if (!title) return alert("Please enter a track title!");

        const progressContainer = document.getElementById('upload-progress');
        const progressBar = document.getElementById('progress-fill');
        progressContainer.classList.remove('hidden');
        btnUpload.disabled = true;
        btnUpload.textContent = "Processing...";
        
        let progress = 0;
        const interval = setInterval(() => {
            progress += 25; progressBar.style.width = `${progress}%`;
            if (progress >= 100) {
                clearInterval(interval);
                try {
                    const coverURL = currentCoverFile ? URL.createObjectURL(currentCoverFile) : null;
                    const audioURL = URL.createObjectURL(currentAudioFile);
                    
                    DATA.tracks.unshift({ id: Date.now(), title, year: selectYear.value, genre: selectGenre.value, src: audioURL, coverFile: coverURL });
                    
                    setTimeout(() => {
                        progressContainer.classList.add('hidden'); progressBar.style.width = '0%';
                        dropAudio.innerHTML = `<p>${translations[currentLang].dropAudio}</p>`;
                        dropCover.innerHTML = `<p>${translations[currentLang].dropCover}</p>`;
                        document.getElementById('track-title').value = ''; currentAudioFile = null; currentCoverFile = null;
                        renderAllGrids();
                        alert("Track initialized successfully!");
                    }, 400);
                } catch(e) {
                    alert("Error creating file URL. Memory might be full.");
                    progressContainer.classList.add('hidden'); progressBar.style.width = '0%';
                } finally {
                    btnUpload.disabled = false;
                    btnUpload.textContent = translations[currentLang].btnUpload;
                }
            }
        }, 150);
    });
}

function initFilters() {
    const yearsContainer = document.getElementById('tabs-years');
    const genresContainer = document.getElementById('tabs-genres');

    DATA.years.forEach(year => {
        const btn = document.createElement('div');
        btn.className = `tab ${year === activeYearTab ? 'active' : ''}`;
        btn.textContent = year;
        btn.onclick = () => { activeYearTab = year; updateTabs(yearsContainer, year); renderGrid('grid-years', DATA.tracks.filter(t => t.year === year)); };
        yearsContainer.appendChild(btn);
    });

    DATA.genres.forEach(genre => {
        const btn = document.createElement('div');
        btn.className = `tab ${genre === activeGenreTab ? 'active' : ''}`;
        btn.textContent = genre;
        btn.onclick = () => { activeGenreTab = genre; updateTabs(genresContainer, genre); renderGrid('grid-genres', DATA.tracks.filter(t => t.genre === genre)); };
        genresContainer.appendChild(btn);
    });
}

let activeYearTab = DATA.years[0];
let activeGenreTab = DATA.genres[0];

function updateTabs(container, activeText) { container.querySelectorAll('.tab').forEach(tab => { tab.classList.toggle('active', tab.textContent === activeText); }); }

window.deleteTrack = function(id, event) {
    if(event) event.stopPropagation(); 
    if (confirm('Delete track?')) {
        DATA.tracks = DATA.tracks.filter(track => track.id !== id);
        renderAllGrids();
    }
};

function renderAllGrids() {
    renderGrid('grid-all', DATA.tracks, DATA.tracks);
    renderGrid('grid-years', DATA.tracks.filter(t => t.year === activeYearTab), DATA.tracks.filter(t => t.year === activeYearTab));
    renderGrid('grid-genres', DATA.tracks.filter(t => t.genre === activeGenreTab), DATA.tracks.filter(t => t.genre === activeGenreTab));
}

function renderGrid(containerId, tracksData, contextList) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';
    if (tracksData.length === 0) {
        container.innerHTML = `<p style="text-align: center; color: var(--text-muted); font-size: 0.9rem;">${translations[currentLang].emptyArchive}</p>`;
        return;
    }
    tracksData.forEach(track => {
        const card = document.createElement('div');
        card.className = 'track-card';
        card.onclick = () => playTrack(track, contextList);
        const coverHTML = track.coverFile ? `<img src="${track.coverFile}" alt="Cover">` : ``;
        
        // Крестик генерируется только если isAdmin === true
        const deleteHTML = isAdmin ? `<button class="btn-delete" title="Delete Track" onclick="deleteTrack(${track.id}, event)">✕</button>` : '';

        card.innerHTML = `
            ${deleteHTML}
            <div class="track-cover">${coverHTML}</div>
            <div class="track-title" title="${track.title}">${track.title}</div>
            <div class="track-meta">${track.genre} • ${track.year}</div>
        `;
        container.appendChild(card);
    });
}

// ==========================================
// УМНЫЙ ЭКВАЛАЙЗЕР И ПЛЕЕР
// ==========================================
const audio = document.getElementById('audio-element');
const playerUI = document.getElementById('global-player');
const btnPlayPause = document.getElementById('btn-play-pause');
const btnNext = document.getElementById('btn-next');
const btnPrev = document.getElementById('btn-prev');
const btnShuffle = document.getElementById('btn-shuffle');
const btnRepeat = document.getElementById('btn-repeat');
const progressFilled = document.getElementById('player-progress');
const playerTime = document.getElementById('player-time');
const volumeSlider = document.getElementById('volume-slider');
const progressArea = document.getElementById('progress-click-area');

let isPlaying = false, isShuffle = false, isRepeat = false;
let currentPlaylist = [], currentIndex = -1;

let audioCtx, analyser, source;
const canvasEQ = document.getElementById('equalizer');
const canvasEQCtx = canvasEQ.getContext('2d');

function resizeEQ() {
    const container = document.getElementById('eq-container');
    if(container && container.clientWidth > 0) {
        canvasEQ.width = container.clientWidth;
        canvasEQ.height = container.clientHeight;
    }
}

function initAudioVisualizer() {
    if (!audioCtx) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        audioCtx = new AudioContext();
        analyser = audioCtx.createAnalyser();
        source = audioCtx.createMediaElementSource(audio);
        source.connect(analyser); analyser.connect(audioCtx.destination);
        analyser.fftSize = 128; 
        drawVisualizer();
    }
    if (audioCtx.state === 'suspended') audioCtx.resume();
}

function drawVisualizer() {
    requestAnimationFrame(drawVisualizer);
    if (!isPlaying) return;
    
    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);
    analyser.getByteFrequencyData(dataArray);
    
    canvasEQCtx.clearRect(0, 0, canvasEQ.width, canvasEQ.height);
    const isLight = document.body.classList.contains('light-theme');
    
    const barWidth = (canvasEQ.width / bufferLength) * 2.5;
    let x = 0;
    
    for (let i = 0; i < bufferLength; i++) {
        let barHeight = (dataArray[i] / 255) * canvasEQ.height;
        if (barHeight < 2) barHeight = 2;

        let gradient = canvasEQCtx.createLinearGradient(0, 0, 0, canvasEQ.height);
        if (isLight) {
            gradient.addColorStop(0, 'rgba(0,0,0,0.05)');
            gradient.addColorStop(0.5, '#000000');
            gradient.addColorStop(1, 'rgba(0,0,0,0.05)');
        } else {
            gradient.addColorStop(0, 'rgba(255,255,255,0.05)');
            gradient.addColorStop(0.5, '#ffffff');
            gradient.addColorStop(1, 'rgba(255,255,255,0.05)');
        }

        canvasEQCtx.fillStyle = gradient;
        canvasEQCtx.fillRect(x, (canvasEQ.height - barHeight) / 2, barWidth - 1, barHeight);
        x += barWidth;
    }
}

function playTrack(track, playlist) {
    currentPlaylist = playlist; 
    currentIndex = currentPlaylist.findIndex(t => t.id === track.id);
    
    playerUI.classList.remove('hidden'); 
    document.getElementById('player-title').textContent = track.title;
    
    const coverEl = document.getElementById('player-cover');
    if (track.coverFile) {
        coverEl.style.backgroundImage = `url(${track.coverFile})`;
        coverEl.style.border = 'none';
    } else {
        coverEl.style.backgroundImage = 'none';
        coverEl.style.border = '1px solid var(--glass-border)';
    }

    audio.src = track.src; 
    audio.volume = volumeSlider.value;
    
    initAudioVisualizer(); 
    setTimeout(resizeEQ, 50); 
    
    audio.play(); 
    isPlaying = true; 
    document.getElementById('icon-play').style.display = 'none';
    document.getElementById('icon-pause').style.display = 'block';
}

function initPlayerControls() {
    btnPlayPause.onclick = () => {
        const iconPlay = document.getElementById('icon-play');
        const iconPause = document.getElementById('icon-pause');
        
        if (isPlaying) { 
            audio.pause(); 
            iconPlay.style.display = 'block'; iconPause.style.display = 'none';
        } else { 
            audio.play(); 
            iconPlay.style.display = 'none'; iconPause.style.display = 'block';
            initAudioVisualizer(); 
        }
        isPlaying = !isPlaying;
    };

    btnNext.onclick = () => {
        if (currentPlaylist.length === 0) return;
        if (isShuffle) currentIndex = Math.floor(Math.random() * currentPlaylist.length);
        else currentIndex = (currentIndex + 1) % currentPlaylist.length;
        playTrack(currentPlaylist[currentIndex], currentPlaylist);
    };

    btnPrev.onclick = () => {
        if (currentPlaylist.length === 0) return;
        currentIndex = (currentIndex - 1 + currentPlaylist.length) % currentPlaylist.length;
        playTrack(currentPlaylist[currentIndex], currentPlaylist);
    };

    btnShuffle.onclick = () => { isShuffle = !isShuffle; btnShuffle.classList.toggle('active', isShuffle); };
    btnRepeat.onclick = () => { isRepeat = !isRepeat; btnRepeat.classList.toggle('active', isRepeat); };

    volumeSlider.addEventListener('input', (e) => { audio.volume = e.target.value; });

    progressArea.addEventListener('click', (e) => {
        if(!audio.duration) return;
        const rect = progressArea.getBoundingClientRect();
        audio.currentTime = ((e.clientX - rect.left) / rect.width) * audio.duration;
    });

    audio.addEventListener('timeupdate', () => {
        if (!audio.duration) return;
        progressFilled.style.width = `${(audio.currentTime / audio.duration) * 100}%`;
        playerTime.textContent = `${formatTime(audio.currentTime)} / ${formatTime(audio.duration)}`;
    });

    audio.addEventListener('ended', () => {
        if (isRepeat) { audio.currentTime = 0; audio.play(); } 
        else btnNext.click();
    });
}