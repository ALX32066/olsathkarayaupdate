// --- FIREBASE INITIALIZATION ENGINE ---
const firebaseConfig = {
    databaseURL: "https://olsathkaraya-d79f2-default-rtdb.firebaseio.com/"
};
firebase.initializeApp(firebaseConfig);
const database = firebase.database();

// --- INITIAL AUTOMATIC SYSTEM DATA (DEFAULT VALUES) ---
const defaultSchools = [
    { name: "A/මධ්‍ය මහා විද්‍යාලය", date: "2026 පෙබරවාරි 15", count: "150+", img: "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&q=80&w=600", gallery: "", video: "" },
    { name: "B/මහා විද්‍යාලය", date: "2026 මාර්තු 02", count: "210+", img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=600", gallery: "", video: "" }
];

const defaultTeachers = [
    { name: "කසුන් පෙරේරා", uni: "මොරටුව විශ්වවිද්‍යාලය", degree: "ඉංජිනේරු පීඨය", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400&h=500", wa: "https://wa.me/94771234567" },
    { name: "නිමල් සිල්වා", uni: "කොළඹ විශ්වවිද්‍යාලය", degree: "IT (පරිගණක පීඨය)", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400&h=500", wa: "https://wa.me/94772345678" },
    { name: "රුවන් ප්‍රනාන්දු", uni: "රුහුණ විශ්වවිද්‍යාලය", degree: "මැනේජ්මන්ට් පීඨය", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400&h=500", wa: "https://wa.me/94773456789" },
    { name: "අසංක කුමාර", uni: "පේරාදෙණිය විශ්වවිද්‍යාලය", degree: "විද්‍යා පීඨය (BSc)", img: "https://images.unsplash.com/photo-1628157582853-a796fa650a6a?auto=format&fit=crop&q=80&w=400&h=500", wa: "https://wa.me/94774567890" }
];

let schools = [];
let teachers = [];

// Firebase වලින් සජීවීව දත්ත ලබාගැනීම (Realtime Sync Engine)
database.ref('data/').on('value', (snapshot) => {
    const firebaseData = snapshot.val();
    if (firebaseData) {
        schools = firebaseData.schools || defaultSchools;
        teachers = firebaseData.teachers || defaultTeachers;
    } else {
        schools = defaultSchools;
        teachers = defaultTeachers;
        database.ref('data/').set({ schools, teachers });
    }
    
    renderUserView();
    renderAdminLists();
});

// --- 1. USER ENGINE: RENDER INDEX.HTML CARDS WITH LIVE ANIMATIONS ---
function renderUserView() {
    const schoolGrid = document.getElementById('school-grid');
    if (schoolGrid) {
        schoolGrid.innerHTML = schools.map((s, idx) => `
            <div onclick="openGalleryModal(${idx})" class="group bg-white dark:bg-slate-900/50 rounded-[32px] overflow-hidden border border-slate-200/60 dark:border-slate-800/60 shadow-sm hover:shadow-2xl hover:shadow-blue-500/20 hover:-translate-y-2 transition-all duration-500 ease-out cursor-pointer">
                <div class="h-48 overflow-hidden bg-slate-200 dark:bg-slate-800 relative">
                    <img src="${s.img}" alt="${s.name}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out">
                    <div class="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                         <span class="bg-white/20 backdrop-blur-md text-white font-bold text-xs px-4 py-2 rounded-full border border-white/20"><i class="fas fa-expand mr-1.5"></i>සියලු විස්තර බලන්න</span>
                    </div>
                </div>
                <div class="p-6 bg-white dark:bg-slate-900/90 border-t border-transparent dark:border-slate-800/60">
                    <h3 class="font-bold text-lg text-slate-900 dark:text-slate-100 leading-snug group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors duration-300">${s.name}</h3>
                    <div class="mt-4 flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
                        <span class="flex items-center gap-1.5"><i class="far fa-calendar-alt text-blue-500 group-hover:rotate-12 transition-transform duration-300"></i> ${s.date}</span>
                        <span class="flex items-center gap-1.5 bg-blue-500/5 dark:bg-blue-500/10 px-2.5 py-1 rounded-lg text-blue-600 dark:text-blue-400 font-bold border border-blue-500/10"><i class="fas fa-users text-[10px]"></i> ${s.count}</span>
                    </div>
                </div>
            </div>
        `).join('');
    }

    const teacherGrid = document.getElementById('teacher-grid');
    if (teacherGrid) {
        teacherGrid.innerHTML = teachers.map(t => `
            <div class="w-full max-w-[265px] bg-[#091524] rounded-[32px] p-3 shadow-2xl border border-blue-950/50 flex flex-col justify-between group hover:scale-[1.03] hover:shadow-blue-500/10 hover:border-blue-500/30 transition-all duration-500 ease-out">
                <div class="relative rounded-[24px] overflow-hidden aspect-[4/5] bg-slate-800">
                    <img src="${t.img}" alt="${t.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out">
                    <div class="absolute inset-0 bg-gradient-to-t from-[#091524] via-transparent to-transparent opacity-95"></div>
                    
                    <div class="absolute bottom-4 left-4 right-4">
                        <h4 class="font-bold text-lg text-white leading-tight tracking-wide">${t.name}</h4>
                        <p class="text-xs text-blue-400 font-medium mt-1">${t.uni}</p>
                        <span class="inline-block mt-1.5 bg-blue-500/10 text-blue-300 border border-blue-500/20 px-2 py-0.5 rounded-md text-[10px] font-bold">${t.degree}</span>
                    </div>
                </div>
                <div class="pt-3 pb-1 px-1">
                    <a href="${t.wa}" target="_blank" class="w-full bg-blue-600/10 hover:bg-blue-600 text-blue-400 hover:text-white font-bold text-xs py-2.5 rounded-xl border border-blue-500/20 transition-all flex items-center justify-center gap-2 shadow-sm">
                        <i class="fab fa-whatsapp text-sm"></i> සම්බන්ධ වන්න
                    </a>
                </div>
            </div>
        `).join('');
    }
}

// --- POPUP GALLERY MODAL CONTROLLERS ---
window.openGalleryModal = function(idx) {
    const s = schools[idx];
    const modal = document.getElementById('gallery-modal');
    const modalBox = modal.querySelector('div');
    
    document.getElementById('modal-school-name').innerText = s.name;
    document.getElementById('modal-school-meta').innerHTML = `<i class="far fa-calendar-alt text-blue-500 mr-1"></i> ${s.date} &nbsp;•&nbsp; <i class="fas fa-users text-blue-500 mr-1"></i> සිසුන් ${s.count} සහභාගී විය`;
    
    // Process Images Grid
    const imgGrid = document.getElementById('modal-images-grid');
    let imagesList = [s.img]; // Default Main Image
    
    if(s.gallery && s.gallery.trim() !== "") {
        const extraImgs = s.gallery.split(',').map(url => url.trim());
        imagesList = imagesList.concat(extraImgs);
    }
    
    imgGrid.innerHTML = imagesList.map(url => `
        <div class="overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200/30 dark:border-slate-700/30 aspect-video group/item relative shadow-inner">
            <img src="${url}" class="w-full h-full object-cover transition-transform duration-500 hover:scale-110">
        </div>
    `).join('');

    // Process Video Embed Section
    const videoSec = document.getElementById('modal-video-sec');
    const videoContainer = document.getElementById('modal-video-container');
    
    if(s.video && s.video.includes('youtube.com/embed/')) {
        videoSec.classList.remove('hidden');
        videoContainer.innerHTML = `<iframe class="w-full h-full" src="${s.video}" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
    } else {
        videoSec.classList.add('hidden');
        videoContainer.innerHTML = '';
    }

    // Trigger Luxury Animations
    modal.classList.remove('hidden');
    setTimeout(() => {
        modal.classList.remove('opacity-0');
        modal.classList.add('opacity-100');
        modalBox.classList.remove('scale-95');
        modalBox.classList.add('scale-100');
    }, 20);
}

window.closeGalleryModal = function() {
    const modal = document.getElementById('gallery-modal');
    const modalBox = modal.querySelector('div');
    
    modal.classList.remove('opacity-100');
    modal.classList.add('opacity-0');
    modalBox.classList.remove('scale-100');
    modalBox.classList.add('scale-95');
    
    setTimeout(() => {
        modal.classList.add('hidden');
        document.getElementById('modal-video-container').innerHTML = ''; // Stop video playback
    }, 300);
}

// --- 2. ADMIN ENGINE: RENDER DATA LISTS IN DASHBOARD ---
function renderAdminLists() {
    const schoolsList = document.getElementById('admin-schools-list');
    if (schoolsList) {
        schoolsList.innerHTML = schools.map((s, idx) => `
            <div class="flex items-center justify-between bg-white dark:bg-slate-950 p-3 rounded-xl border border-slate-200 dark:border-slate-800 text-xs shadow-sm">
                <span class="font-medium truncate max-w-[220px] text-slate-800 dark:text-slate-200">${s.name}</span>
                <div class="flex space-x-1 flex-shrink-0">
                    <button onclick="editSchool(${idx})" class="p-1.5 bg-blue-500/10 text-blue-500 rounded-lg hover:bg-blue-500 hover:text-white"><i class="fas fa-edit"></i></button>
                    <button onclick="deleteSchool(${idx})" class="p-1.5 bg-red-500/10 text-red-400 rounded-lg hover:bg-red-500 hover:text-white"><i class="fas fa-trash"></i></button>
                </div>
            </div>
        `).join('');
    }

    const teachersList = document.getElementById('admin-teachers-list');
    if (teachersList) {
        teachersList.innerHTML = teachers.map((t, idx) => `
            <div class="flex items-center justify-between bg-white dark:bg-slate-950 p-3 rounded-xl border border-slate-200 dark:border-slate-800 text-xs shadow-sm">
                <span class="font-medium truncate max-w-[220px] text-slate-800 dark:text-slate-200">${t.name} (${t.degree})</span>
                <div class="flex space-x-1 flex-shrink-0">
                    <button onclick="editTeacher(${idx})" class="p-1.5 bg-cyan-500/10 text-cyan-500 rounded-lg hover:bg-cyan-500 hover:text-white"><i class="fas fa-edit"></i></button>
                    <button onclick="deleteTeacher(${idx})" class="p-1.5 bg-red-500/10 text-red-500 rounded-lg hover:bg-red-500 hover:text-white"><i class="fas fa-trash"></i></button>
                </div>
            </div>
        `).join('');
    }
}

// --- 3. ACTIONS ENGINE: FORMS & FIREBASE SYNC CONTROL ---
document.getElementById('admin-school-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const idx = parseInt(document.getElementById('school-edit-index').value);
    const newData = {
        name: document.getElementById('school-name').value,
        date: document.getElementById('school-date').value,
        count: document.getElementById('school-count').value,
        img: document.getElementById('school-img').value,
        gallery: document.getElementById('school-gallery') ? document.getElementById('school-gallery').value : "",
        video: document.getElementById('school-video') ? document.getElementById('school-video').value : ""
    };

    if (idx === -1) schools.push(newData);
    else schools[idx] = newData;

    database.ref('data/').update({ schools: schools });
    this.reset();
    document.getElementById('school-edit-index').value = "-1";
    document.getElementById('school-submit-btn').innerText = "පාසල සුරකින්න";
});

window.deleteSchool = function(idx) {
    if(confirm("මෙම පාසල සම්පූර්ණයෙන්ම ඉවත් කිරීමට අවශ්‍යද?")) {
        schools.splice(idx, 1);
        database.ref('data/').update({ schools: schools });
    }
}

window.editSchool = function(idx) {
    const s = schools[idx];
    document.getElementById('school-edit-index').value = idx;
    document.getElementById('school-name').value = s.name;
    document.getElementById('school-date').value = s.date;
    document.getElementById('school-count').value = s.count;
    document.getElementById('school-img').value = s.img;
    if(document.getElementById('school-gallery')) document.getElementById('school-gallery').value = s.gallery || "";
    if(document.getElementById('school-video')) document.getElementById('school-video').value = s.video || "";
    document.getElementById('school-submit-btn').innerText = "යාවත්කාලීන කරන්න";
}

document.getElementById('admin-teacher-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const idx = parseInt(document.getElementById('teacher-edit-index').value);
    const newData = {
        name: document.getElementById('teacher-name').value,
        uni: document.getElementById('teacher-uni').value,
        degree: document.getElementById('teacher-degree').value,
        img: document.getElementById('teacher-img').value,
        wa: document.getElementById('teacher-wa').value
    };

    if (idx === -1) teachers.push(newData);
    else teachers[idx] = newData;

    database.ref('data/').update({ teachers: teachers });
    this.reset();
    document.getElementById('teacher-edit-index').value = "-1";
    document.getElementById('teacher-submit-btn').innerText = "දේශකයා සුරකින්න";
});

window.deleteTeacher = function(idx) {
    if(confirm("මෙම දේශකයා පද්ධතියෙන් ඉවත් කිරීමට අවශ්‍යද?")) {
        teachers.splice(idx, 1);
        database.ref('data/').update({ teachers: teachers });
    }
}

window.editTeacher = function(idx) {
    const t = teachers[idx];
    document.getElementById('teacher-edit-index').value = idx;
    document.getElementById('teacher-name').value = t.name;
    document.getElementById('teacher-uni').value = t.uni;
    document.getElementById('teacher-degree').value = t.degree;
    document.getElementById('teacher-img').value = t.img;
    document.getElementById('teacher-wa').value = t.wa;
    document.getElementById('teacher-submit-btn').innerText = "දේශකයා යාවත්කාලීන කරන්න";
}

// --- 4. EXCLUSIVE PAGE ROUTING & SECURITY GATE ---
const loginForm = document.getElementById('popup-login-form');
const loginError = document.getElementById('login-error-msg');
const loginSec = document.getElementById('admin-login-sec');
const dashboardSec = document.getElementById('admin-dashboard-sec');
const logoutBtn = document.getElementById('admin-logout-btn');

if (loginForm) {
    if(sessionStorage.getItem('isAdminLoggedIn') === 'true') {
        showDashboard();
    }

    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const user = document.getElementById('popup-username').value;
        const pass = document.getElementById('popup-password').value;

        if (user === 'sathkaraya' && pass === 'sathkaraya@2026') {
            sessionStorage.setItem('isAdminLoggedIn', 'true');
            loginError.classList.add('hidden');
            this.reset();
            showDashboard();
        } else {
            loginError.classList.remove('hidden');
        }
    });

    logoutBtn?.addEventListener('click', () => {
        sessionStorage.removeItem('isAdminLoggedIn');
        dashboardSec.classList.add('hidden');
        loginSec.classList.remove('transition-all');
        loginSec.removeAttribute('style'); 
        window.location.reload();
    });
}

function showDashboard() {
    if(loginSec) loginSec.style.display = 'none';
    if(dashboardSec) dashboardSec.classList.remove('hidden');
    if(logoutBtn) logoutBtn.classList.remove('hidden');
    renderAdminLists();
}

// --- 5. DARK & LIGHT MODE THEME SWITCHER (DEFAULT: DARK MODE FIRST) ---
const themeToggleBtn = document.getElementById('theme-toggle-switch');
const switchCircle = document.getElementById('switch-circle');
const switchIcon = document.getElementById('switch-icon');

function updateValueCardsTheme(isDark) {
    const objectiveCards = document.querySelectorAll('.gold-glow-card');
    
    objectiveCards.forEach(card => {
        if (isDark) {
            card.style.backgroundColor = '';
            card.style.borderColor = '';
            
            const title = card.querySelector('h3');
            if (title) title.style.color = '';
            const description = card.querySelector('p');
            if (description) description.style.color = '';
            const iconContainer = card.querySelector('.w-14');
            if (iconContainer) {
                iconContainer.style.backgroundColor = '';
                iconContainer.style.color = '';
            }
        } else {
            card.style.setProperty('background-color', 'rgba(50, 93, 219, 0.14)', 'important');
            card.style.setProperty('border-color', 'rgba(50, 93, 219, 0.35)', 'important');
            
            const title = card.querySelector('h3');
            if (title) title.style.setProperty('color', '#1E3A8A', 'important');
            
            const description = card.querySelector('p');
            if (description) description.style.setProperty('color', '#334155', 'important');
            
            const iconContainer = card.querySelector('.w-14');
            if (iconContainer) {
                iconContainer.style.setProperty('background-color', 'rgba(50, 93, 219, 0.15)', 'important');
                iconContainer.style.setProperty('color', '#325DDB', 'important');
            }
        }
    });
}

function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTheme === null) {
        localStorage.setItem('theme', 'dark');
        setDarkMode();
    } else if (savedTheme === 'light') {
        setLightMode();
    } else {
        setDarkMode();
    }
}

function setDarkMode() {
    document.documentElement.classList.add('dark');
    if(switchCircle) switchCircle.style.transform = 'translateX(32px)';
    if(switchIcon) switchIcon.className = 'fas fa-moon text-blue-500 text-[10px]';
    updateValueCardsTheme(true);
}

function setLightMode() {
    document.documentElement.classList.remove('dark');
    if(switchCircle) switchCircle.style.transform = 'translateX(0px)';
    if(switchIcon) switchIcon.className = 'fas fa-sun text-amber-500 text-[10px]';
    updateValueCardsTheme(false);
}

themeToggleBtn?.addEventListener('click', () => {
    if (document.documentElement.classList.contains('dark')) {
        localStorage.setItem('theme', 'light');
        setLightMode();
    } else {
        localStorage.setItem('theme', 'dark');
        setDarkMode();
    }
});

// --- 6. MOBILE SMART SCROLL-GLOW CONTROLLER ---
function initMobileScrollGlow() {
    if (window.innerWidth >= 768) return; 

    const objectiveCards = document.querySelectorAll('.gold-glow-card');
    const observerOptions = {
        root: null,
        rootMargin: '-15% 0px -15% 0px',
        threshold: 0.6
    };

    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const card = entry.target;
                if (document.documentElement.classList.contains('dark')) {
                    card.style.setProperty('border-color', 'rgba(253, 224, 71, 1)', 'important');
                    card.style.setProperty('box-shadow', '0 20px 40px -10px rgba(234, 179, 8, 0.45), 0 0 30px rgba(234, 179, 8, 0.25)', 'important');
                    cardObserver.unobserve(card);
                    setTimeout(() => {
                        card.style.borderColor = '';
                        card.style.boxShadow = '';
                    }, 1500);
                }
            }
        });
    }, observerOptions);

    objectiveCards.forEach(card => cardObserver.observe(card));
}

// පද්ධතීන් පණ ගැන්වීම
initTheme();

document.addEventListener("DOMContentLoaded", () => {
    setTimeout(initMobileScrollGlow, 500);
});