/**
 * Agricultural & Agrarian Insurance Board (AAIB) Sri Lanka Portal
 * 9 Schemes Interactive Logic & Calculators Script
 */

document.addEventListener('DOMContentLoaded', () => {
    initTabNavigation();
    initThemeToggle();
    initMobileMenu();
    initGlobalSearch();
    initPensionCalculator();
    initLivestockCalculator();
    initSuwasethaCalculator();
    initMachineryCalculator();
    initCropCalculator();
    initEmergencyJump();
    initKeyboardShortcuts();
});

/* ==========================================
   1. TAB NAVIGATION & MOBILE MENU SYSTEM
   ========================================== */
function initTabNavigation() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const targetTabId = btn.getAttribute('data-tab');
            switchTab(targetTabId);

            // Close mobile menu if open
            const navBar = document.getElementById('portal-nav-bar');
            if (navBar && navBar.classList.contains('mobile-open')) {
                navBar.classList.remove('mobile-open');
                const menuIcon = document.getElementById('menu-icon');
                if (menuIcon) menuIcon.setAttribute('data-lucide', 'menu');
                if (window.lucide) lucide.createIcons();
            }
        });
    });
}

function initMobileMenu() {
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const navBar = document.getElementById('portal-nav-bar');
    const menuIcon = document.getElementById('menu-icon');

    if (!mobileBtn || !navBar) return;

    mobileBtn.addEventListener('click', () => {
        const isOpen = navBar.classList.toggle('mobile-open');
        if (menuIcon) {
            menuIcon.setAttribute('data-lucide', isOpen ? 'x' : 'menu');
            if (window.lucide) lucide.createIcons();
        }
    });
}

function switchTab(tabId) {
    const allPanes = document.querySelectorAll('.tab-pane');
    const allBtns = document.querySelectorAll('.tab-btn');

    allPanes.forEach(pane => {
        pane.classList.remove('active');
    });

    allBtns.forEach(btn => {
        btn.classList.remove('active');
        btn.setAttribute('aria-selected', 'false');
    });

    const activePane = document.getElementById(tabId);
    const activeBtns = document.querySelectorAll(`.tab-btn[data-tab="${tabId}"]`);

    if (activePane) {
        activePane.classList.add('active');
        activeBtns.forEach(b => {
            b.classList.add('active');
            b.setAttribute('aria-selected', 'true');
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

/* ==========================================
   2. THEME TOGGLE (LIGHT / DARK)
   ========================================== */
function initThemeToggle() {
    const toggleBtn = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');

    if (!toggleBtn) return;

    const savedTheme = localStorage.getItem('aaib-theme') || 'light';
    setTheme(savedTheme);

    toggleBtn.addEventListener('click', () => {
        const currentTheme = document.body.classList.contains('theme-dark') ? 'dark' : 'light';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
    });

    function setTheme(theme) {
        if (theme === 'dark') {
            document.body.classList.remove('theme-light');
            document.body.classList.add('theme-dark');
            if (themeIcon) themeIcon.setAttribute('data-lucide', 'sun');
            localStorage.setItem('aaib-theme', 'dark');
        } else {
            document.body.classList.remove('theme-dark');
            document.body.classList.add('theme-light');
            if (themeIcon) themeIcon.setAttribute('data-lucide', 'moon');
            localStorage.setItem('aaib-theme', 'light');
        }
        if (window.lucide) lucide.createIcons();
    }
}

/* ==========================================
   3. GLOBAL SEARCH INDEX ACROSS ALL 9 SCHEMES
   ========================================== */
const searchDatabase = [
    { title: "ගොවි විශ්‍රාම වැටුප් මූලික සුදුසුකම්", tab: "tab-pension", desc: "ශ්‍රී ලාංකික පුරවැසියෙකු වීම, ඉඩම්/කුඹුරු හිමිකරුවෙකු හෝ කුලීකරුවෙකු වීම." },
    { title: "ගොවි තත්ත්වය තහවුරු කරන බලයලත් නිලධාරීන්", tab: "tab-pension", desc: "පශු වෛද්‍ය, ග්‍රාම නිලධාරී, කෘෂිකර්ම උපදේශක, මහවැලි කළමනාකරු, ආර්ථික සංවර්ධන නිලධාරී." },
    { title: "විශ්‍රාම වැටුප් ගුණාකාර (Multipliers)", tab: "tab-pension", desc: "2x, 5x, 10x ආදී වශයෙන් මූලික විශ්‍රාම වැටුප වැඩි කරගැනීමේ ක්‍රමය." },
    { title: "පශු රක්ෂණ මූලික ආවරණ (Cattle & Livestock Cover)", tab: "tab-livestock-health", desc: "හදිසි අනතුරු, මාරාන්තික රෝග සහ පූර්ණ බෙලහීනතාවයට උපරිම 1 වසරක ආවරණය." },
    { title: "සුවසෙත සෞඛ්‍ය හා වෛද්‍ය රක්ෂණය (Suwasetha Schemes 1-6)", tab: "tab-livestock-health", desc: "රජයේ සහ පෞද්ගලික රෝහල් බිල්පත් ප්‍රතිපූරණය, අනතුරු ආවරණ රු. 100k - 500k." },
    { title: "කෘෂිකාර්මික උපකරණ රක්ෂණය (Agricultural Equipment)", tab: "tab-machinery-vehicle", desc: "රු. 100,000 දක්වා උපකරණ සඳහා ස්ථාවර රු. 275/288 වාරික සහ 10% තොග වට්ටම්." },
    { title: "තෙවන පාර්ශ්වීය රථවාහන රක්ෂණය (Third Party Vehicles)", tab: "tab-machinery-vehicle", desc: "ට්‍රැක්ටර් (රු. 500-700), යතුරුපැදි (රු. 550), කාර් (රු. 1,000) සහ ලොරි ගාස්තු." },
    { title: "කුරුඳු තැලීම රක්ෂණය (Cinnamon Peeling Accident Cover)", tab: "tab-crops-special", desc: "කුරුඳු ශිල්පීන්ගේ අනතුරු සඳහා රු. 500k/1M ආවරණ සහ අවමංගල්‍ය පාරිතෝෂිත." },
    { title: "බිත්තර වී නිෂ්පාදන ගොවිපළවල් රක්ෂණය (Seed Paddy Farms)", tab: "tab-crops-special", desc: "අක්කරයකට රු. 180,000 ආවරණය @ රු. 13,600 වාරිකය (2025/12/22 නවීකරණය)." },
    { title: "බිම්මල් වගා රක්ෂණය (Mushroom Cultivation)", tab: "tab-crops-special", desc: "බෑගයකට රු. 90-120 ආවරණය @ 9% වාරිකය (බෑග 250 අවම සීමාව යටතේ)." },
    { title: "රබර් වගා රක්ෂණය (Rubber Cultivation)", tab: "tab-crops-special", desc: "සැලසුම් 1, 2, 3 යටතේ පැළයකට රු. 300 - 1,700 දක්වා වසර 5+ ආවරණ." }
];

function initGlobalSearch() {
    const searchInput = document.getElementById('global-search');
    const panel = document.getElementById('search-results-panel');
    const resultsList = document.getElementById('search-results-list');
    const resultsCount = document.getElementById('results-count');
    const closeBtn = document.getElementById('close-search-btn');

    if (!searchInput) return;

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.trim().toLowerCase();
        if (query.length < 2) {
            panel.classList.add('hidden');
            return;
        }

        const matches = searchDatabase.filter(item => 
            item.title.toLowerCase().includes(query) || 
            item.desc.toLowerCase().includes(query)
        );

        renderSearchResults(matches);
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            panel.classList.add('hidden');
            searchInput.value = '';
        });
    }

    function renderSearchResults(matches) {
        resultsList.innerHTML = '';
        resultsCount.textContent = matches.length;

        if (matches.length === 0) {
            resultsList.innerHTML = '<p class="text-muted" style="padding: 10px;">ලබාදුන් සෙවුම් පදය සඳහා කිසිදු තොරතුරක් හමුනොවිණි.</p>';
        } else {
            matches.forEach(item => {
                const card = document.createElement('div');
                card.className = 'search-result-item';
                card.innerHTML = `
                    <h5>${item.title}</h5>
                    <p>${item.desc}</p>
                `;
                card.addEventListener('click', () => {
                    switchTab(item.tab);
                    panel.classList.add('hidden');
                    searchInput.value = '';
                });
                resultsList.appendChild(card);
            });
        }
        panel.classList.remove('hidden');
    }
}

function initKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
            e.preventDefault();
            const searchInput = document.getElementById('global-search');
            if (searchInput) searchInput.focus();
        }
    });
}

/* ==========================================
   4. FARMERS' PENSION CALCULATOR LOGIC
   ========================================== */
const pensionTableData = {
    18: { monthly: 27, halfYearly: 160, single: 3628 },
    25: { monthly: 51, halfYearly: 301, single: 6692 },
    35: { monthly: 133, halfYearly: 781, single: 16024 },
    45: { monthly: 394, halfYearly: 2319, single: 38749 },
    55: { monthly: 2027, halfYearly: 11922, single: 96991 }
};

function initPensionCalculator() {
    const ageInput = document.getElementById('pension-age');
    const spouseSelect = document.getElementById('spouse-option');
    const multSelect = document.getElementById('pension-multiplier');

    if (!ageInput) return;

    [ageInput, spouseSelect, multSelect].forEach(el => {
        el.addEventListener('input', calculatePension);
        el.addEventListener('change', calculatePension);
    });

    calculatePension();
}

function calculatePension() {
    const age = parseInt(document.getElementById('pension-age').value) || 18;
    const spouse = document.getElementById('spouse-option').value === 'yes';
    const mult = parseInt(document.getElementById('pension-multiplier').value) || 1;

    const base = getInterpolatedPremium(age);
    const spouseFactor = spouse ? 1.41 : 1.0;

    const monthlyPrem = Math.round(base.monthly * spouseFactor * mult);
    const halfyearlyPrem = Math.round(base.halfYearly * spouseFactor * mult);
    const singlePrem = Math.round(base.single * spouseFactor * mult);
    const targetBasePension = 1000 * mult;

    document.getElementById('res-target-pension').textContent = `රු. ${targetBasePension.toLocaleString()}/-`;
    document.getElementById('res-monthly-premium').textContent = `රු. ${monthlyPrem.toLocaleString()}/-`;
    document.getElementById('res-halfyearly-premium').textContent = `රු. ${halfyearlyPrem.toLocaleString()}/-`;
    document.getElementById('res-single-premium').textContent = `රු. ${singlePrem.toLocaleString()}/-`;
}

function getInterpolatedPremium(targetAge) {
    if (pensionTableData[targetAge]) return pensionTableData[targetAge];
    const ages = Object.keys(pensionTableData).map(Number).sort((a,b) => a - b);
    if (targetAge <= ages[0]) return pensionTableData[ages[0]];
    if (targetAge >= ages[ages.length - 1]) return pensionTableData[ages[ages.length - 1]];

    let lowerAge = ages[0], upperAge = ages[ages.length - 1];
    for (let i = 0; i < ages.length - 1; i++) {
        if (targetAge >= ages[i] && targetAge <= ages[i+1]) {
            lowerAge = ages[i]; upperAge = ages[i+1]; break;
        }
    }
    const ratio = (targetAge - lowerAge) / (upperAge - lowerAge);
    return {
        monthly: Math.round(pensionTableData[lowerAge].monthly + ratio * (pensionTableData[upperAge].monthly - pensionTableData[lowerAge].monthly)),
        halfYearly: Math.round(pensionTableData[lowerAge].halfYearly + ratio * (pensionTableData[upperAge].halfYearly - pensionTableData[lowerAge].halfYearly)),
        single: Math.round(pensionTableData[lowerAge].single + ratio * (pensionTableData[upperAge].single - pensionTableData[lowerAge].single))
    };
}

/* ==========================================
   5. SUWASETHA HEALTH CALCULATOR LOGIC
   ========================================== */
const suwasethaRates = {
    1: { govtHead: 1600, govtChild: 800, privHead: 2000, privChild: 1200 },
    2: { govtHead: 1200, govtChild: 600, privHead: 1500, privChild: 900 },
    3: { govtHead: 800, govtChild: 400, privHead: 1000, privChild: 600 },
    4: { govtHead: 400, govtChild: 200, privHead: 500, privChild: 300 }
};

function initSuwasethaCalculator() {
    const schemeSel = document.getElementById('suwasetha-scheme');
    const typeSel = document.getElementById('suwasetha-hosp-type');
    const childInp = document.getElementById('suwasetha-children');

    if (!schemeSel) return;

    [schemeSel, typeSel, childInp].forEach(el => {
        el.addEventListener('input', calculateSuwasetha);
        el.addEventListener('change', calculateSuwasetha);
    });

    calculateSuwasetha();
}

function calculateSuwasetha() {
    const scheme = parseInt(document.getElementById('suwasetha-scheme').value) || 3;
    const isPrivate = document.getElementById('suwasetha-hosp-type').value === 'private';
    const children = parseInt(document.getElementById('suwasetha-children').value) || 0;

    const rate = suwasethaRates[scheme] || suwasethaRates[3];
    const headPrem = isPrivate ? rate.privHead : rate.govtHead;
    const childPrem = (isPrivate ? rate.privChild : rate.govtChild) * children;
    const policyFee = 25;
    const total = headPrem + childPrem + policyFee;

    document.getElementById('res-suw-head').textContent = `රු. ${headPrem.toLocaleString()}/-`;
    document.getElementById('res-suw-child-cnt').textContent = children;
    document.getElementById('res-suw-children').textContent = `රු. ${childPrem.toLocaleString()}/-`;
    document.getElementById('res-suw-total').textContent = `රු. ${total.toLocaleString()}/-`;
}

/* ==========================================
   6. LIVESTOCK CALCULATOR LOGIC
   ========================================== */
function initLivestockCalculator() {
    const typeSelect = document.getElementById('ls-type');
    const valInput = document.getElementById('ls-value');
    const countInput = document.getElementById('ls-count');

    if (!typeSelect) return;
    [typeSelect, valInput, countInput].forEach(el => {
        el.addEventListener('input', calculateLivestock);
        el.addEventListener('change', calculateLivestock);
    });
    calculateLivestock();
}

function calculateLivestock() {
    const type = document.getElementById('ls-type').value;
    const singleVal = parseFloat(document.getElementById('ls-value').value) || 0;
    const count = parseInt(document.getElementById('ls-count').value) || 1;

    let rate = (type === 'goat') ? 0.07 : (singleVal > 100000 ? 0.04 : 0.03);
    let totalBase = singleVal * rate * count;
    let disc = 0;
    if (count >= 75) disc = 0.15;
    else if (count >= 51) disc = 0.125;
    else if (count >= 26) disc = 0.10;
    else if (count >= 11) disc = 0.05;

    const net = Math.round(totalBase * (1 - disc) + 100);
    const elem = document.getElementById('ls-res-net-premium');
    if (elem) elem.textContent = `රු. ${net.toLocaleString()}/-`;
}

/* ==========================================
   7. MACHINERY & VEHICLE CALCULATOR LOGIC
   ========================================== */
function initMachineryCalculator() {
    const valInp = document.getElementById('machinery-val');
    if (!valInp) return;
    valInp.addEventListener('input', calculateMachinery);
    calculateMachinery();
}

function calculateMachinery() {
    const val = parseFloat(document.getElementById('machinery-val').value) || 20000;
    let base = 250;
    if (val > 20000) {
        const extraThousand = Math.ceil((val - 20000) / 1000);
        base += extraThousand * 13;
    }
    const total = base + 25; // Rs. 25 policy/admin fee
    const elem = document.getElementById('res-machinery-total');
    if (elem) elem.textContent = `රු. ${total.toLocaleString()}/-`;
}

/* ==========================================
   8. SPECIAL CROPS CALCULATOR LOGIC
   ========================================== */
function initCropCalculator() {
    const typeSel = document.getElementById('crop-type');
    const unitsInp = document.getElementById('crop-units');

    if (!typeSel) return;
    [typeSel, unitsInp].forEach(el => {
        el.addEventListener('input', calculateCrop);
        el.addEventListener('change', calculateCrop);
    });
    calculateCrop();
}

function calculateCrop() {
    const type = document.getElementById('crop-type').value;
    const units = parseFloat(document.getElementById('crop-units').value) || 1;

    let total = 0;
    if (type === 'seedpaddy') {
        total = units * 13600; // Rs. 13,600 per acre
    } else if (type === 'mushroom') {
        total = units * 100 * 0.09; // Rs. 100 per bag @ 9%
    } else if (type === 'rubber') {
        total = units * 700 * 0.04; // Plan 2 Yr 3 @ Rs. 700 per tree @ 4% renewal
    }

    const elem = document.getElementById('res-crop-total');
    if (elem) elem.textContent = `රු. ${Math.round(total).toLocaleString()}/-`;
}

function showCalc(calcId) {
    const wrappers = [
        'calc-pension-wrapper', 'calc-livestock-wrapper', 
        'calc-suwasetha-wrapper', 'calc-machinery-wrapper', 'calc-crops-wrapper'
    ];
    const btns = [
        'btn-calc-pension', 'btn-calc-livestock', 
        'btn-calc-suwasetha', 'btn-calc-machinery', 'btn-calc-crops'
    ];

    wrappers.forEach(w => {
        const el = document.getElementById(w);
        if (el) el.classList.add('hidden');
    });

    btns.forEach(b => {
        const el = document.getElementById(b);
        if (el) el.classList.remove('active');
    });

    const activeEl = document.getElementById(calcId);
    if (activeEl) activeEl.classList.remove('hidden');

    const activeBtn = document.getElementById(calcId.replace('wrapper', 'btn').replace('calc-', 'btn-calc-'));
    if (activeBtn) activeBtn.classList.add('active');
}

/* ==========================================
   9. EMERGENCY CLAIM JUMP & MOCK DOWNLOAD
   ========================================== */
function initEmergencyJump() {
    const btnJump = document.getElementById('btn-jump-claim');
    if (btnJump) {
        btnJump.addEventListener('click', () => {
            switchTab('tab-livestock-health');
            setTimeout(() => {
                const target = document.querySelector('.urgent-notice-card');
                if (target) target.scrollIntoView({ behavior: 'smooth' });
            }, 200);
        });
    }
}

function simulateDownload(filename) {
    showToast(`"${filename}" නිල පෝරමය බාගත කිරීම ආරම්භ විය.`);
}

function showToast(message) {
    let toast = document.createElement('div');
    toast.className = 'custom-toast';
    toast.innerHTML = `<i data-lucide="info"></i> ${message}`;
    toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: #0b3c2d;
        color: #d4af37;
        padding: 12px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        font-family: var(--font-body);
        font-size: 0.9rem;
        z-index: 1000;
        display: flex;
        align-items: center;
        gap: 8px;
        animation: fadeIn 0.3s ease-in-out;
    `;
    document.body.appendChild(toast);
    if (window.lucide) lucide.createIcons();

    setTimeout(() => {
        toast.remove();
    }, 4000);
}
