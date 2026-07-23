/**
 * Agricultural & Agrarian Insurance Board (AAIB) Sri Lanka Portal
 * Interactive Logic & Calculators Script
 */

document.addEventListener('DOMContentLoaded', () => {
    initTabNavigation();
    initThemeToggle();
    initMobileMenu();
    initGlobalSearch();
    initPensionCalculator();
    initLivestockCalculator();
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
                const mobileBtn = document.getElementById('mobile-menu-btn');
                if (mobileBtn) {
                    mobileBtn.setAttribute('aria-expanded', 'false');
                    mobileBtn.innerHTML = '<i data-lucide="menu" id="menu-icon"></i>';
                }
                if (window.lucide) lucide.createIcons();
            }
        });
    });
}

function initMobileMenu() {
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const navBar = document.getElementById('portal-nav-bar');
    if (!mobileBtn || !navBar) return;

    mobileBtn.addEventListener('click', () => {
        const isOpen = navBar.classList.toggle('mobile-open');
        mobileBtn.setAttribute('aria-expanded', String(isOpen));
        mobileBtn.innerHTML = `<i data-lucide="${isOpen ? 'x' : 'menu'}" id="menu-icon"></i>`;
        if (window.lucide) lucide.createIcons();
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
   3. GLOBAL SEARCH INDEX & ENGINE
   ========================================== */
const searchDatabase = [
    { title: "ගොවි විශ්‍රාම වැටුප් මූලික සුදුසුකම්", tab: "tab-pension", desc: "ශ්‍රී ලාංකික පුරවැසියෙකු වීම, ඉඩම්/කුඹුරු හිමිකරුවෙකු හෝ කුලීකරුවෙකු වීම." },
    { title: "ගොවි තත්ත්වය තහවුරු කරන බලයලත් නිලධාරීන්", tab: "tab-pension", desc: "පශු වෛද්‍ය, ග්‍රාම නිලධාරී, කෘෂිකර්ම උපදේශක, මහවැලි කළමනාකරු, ආර්ථික සංවර්ධන නිලධාරී." },
    { title: "විශ්‍රාම වැටුප් ගුණාකාර (Multipliers)", tab: "tab-pension", desc: "2x, 5x, 10x ආදී වශයෙන් මූලික විශ්‍රාම වැටුප වැඩි කරගැනීමේ ක්‍රමය." },
    { title: "කලත්‍රයාගේ විශ්‍රාම වැටුප් හිමිකම", tab: "tab-pension", desc: "දායකයාගේ මරණයෙන් පසු කලත්‍රයා වෙත ජීවිතාන්තය දක්වා හිමිවන ආවරණය." },
    { title: "වාරික පැහැර හැරීමේ කොන්දේසි (5 sequential missed payments)", tab: "tab-pension", desc: "අනුගාමී වාරික 5ක් පැහැර හැරියහොත් ප්‍රතිලාභ අහිමි වීම සහ 25%-75% මුදල් ආපසු ගෙවීම්." },
    { title: "පශු රක්ෂණ මූලික ආවරණ (Cattle & Livestock Cover)", tab: "tab-livestock", desc: "හදිසි අනතුරු, මාරාන්තික රෝග සහ පූර්ණ බෙලහීනතාවයට උපරිම 1 වසරක ආවරණය." },
    { title: "සත්ව වර්ගීකරණය සහ වයස් සීමා", tab: "tab-livestock", desc: "කිරි එළදෙනුන් (2-12), කිරි මී දෙනුන් (3-12), එළුවන් (1-6) අවුරුදු සීමා." },
    { title: "ගව රක්ෂණ වාර්ෂික වාරික (3% - 4%)", tab: "tab-livestock", desc: "රු. 100,000 දක්වා 3% ක්ද, රු. 100,000 - 500,000 දක්වා 4% ක්ද වන වාරික." },
    { title: "ජීව වායු ඒකක සහ සත්ව ගෘහ ආවරණය", tab: "tab-livestock", desc: "ජීව වායු ඒකකය (උපරිම රු. 75,000 @ 1.5%), සත්ව ගෘහය (උපරිම රු. 50,000 @ 2.5%)." },
    { title: "පශු රක්ෂණ සමූහ වට්ටම් (Group Discounts)", tab: "tab-livestock", desc: "සතුන් 11-25 (5%), 26-50 (10%), 51-75 (12.5%), 75+ (15%) හිමිවන වට්ටම්." },
    { title: "සතෙකු මියගිය විට ක්‍රියාකළ යුතු ආකාරය & පැය 24 විදුලි පුවත", tab: "tab-livestock", desc: "පැය 24ක් ඇතුළත දිස්ත්‍රික් කාර්යාලයට දැනුම්දීම, EAR TAG භාරදීම, LI-09 පශ්චාත් මරණ වාර්තාව." },
    { title: "පශු රක්ෂණ හිමිකම් පෝරම (LI-05, LI-06, LI-09, LI-10)", tab: "tab-contact", desc: "හිමිකම් අයදුම්පත, සතා පිළිබඳ වාර්තාව, පශ්චාත් මරණ පරීක්ෂණ වාර්තාව." }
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

    document.getElementById('sch-60').textContent = `රු. ${(1000 * mult).toLocaleString()}/-`;
    document.getElementById('sch-64').textContent = `රු. ${(1250 * mult).toLocaleString()}/-`;
    document.getElementById('sch-71').textContent = `රු. ${(2000 * mult).toLocaleString()}/-`;
    document.getElementById('sch-78').textContent = `රු. ${(5000 * mult).toLocaleString()}/-`;
}

function getInterpolatedPremium(targetAge) {
    if (pensionTableData[targetAge]) {
        return pensionTableData[targetAge];
    }

    const ages = Object.keys(pensionTableData).map(Number).sort((a,b) => a - b);
    if (targetAge <= ages[0]) return pensionTableData[ages[0]];
    if (targetAge >= ages[ages.length - 1]) return pensionTableData[ages[ages.length - 1]];

    let lowerAge = ages[0];
    let upperAge = ages[ages.length - 1];

    for (let i = 0; i < ages.length - 1; i++) {
        if (targetAge >= ages[i] && targetAge <= ages[i+1]) {
            lowerAge = ages[i];
            upperAge = ages[i+1];
            break;
        }
    }

    const ratio = (targetAge - lowerAge) / (upperAge - lowerAge);
    const lowerVal = pensionTableData[lowerAge];
    const upperVal = pensionTableData[upperAge];

    return {
        monthly: Math.round(lowerVal.monthly + ratio * (upperVal.monthly - lowerVal.monthly)),
        halfYearly: Math.round(lowerVal.halfYearly + ratio * (upperVal.halfYearly - lowerVal.halfYearly)),
        single: Math.round(lowerVal.single + ratio * (upperVal.single - lowerVal.single))
    };
}

/* ==========================================
   5. LIVESTOCK INSURANCE CALCULATOR LOGIC
   ========================================== */
function initLivestockCalculator() {
    const typeSelect = document.getElementById('ls-type');
    const valInput = document.getElementById('ls-value');
    const countInput = document.getElementById('ls-count');
    const biogasInput = document.getElementById('ls-biogas');
    const shedInput = document.getElementById('ls-shed');
    const chkTransport = document.getElementById('chk-transport');
    const chkFire = document.getElementById('chk-fire');

    if (!typeSelect) return;

    [typeSelect, valInput, countInput, biogasInput, shedInput, chkTransport, chkFire].forEach(el => {
        el.addEventListener('input', calculateLivestock);
        el.addEventListener('change', calculateLivestock);
    });

    calculateLivestock();
}

function calculateLivestock() {
    const type = document.getElementById('ls-type').value;
    const singleVal = parseFloat(document.getElementById('ls-value').value) || 0;
    const count = parseInt(document.getElementById('ls-count').value) || 1;
    const biogasVal = parseFloat(document.getElementById('ls-biogas').value) || 0;
    const shedVal = parseFloat(document.getElementById('ls-shed').value) || 0;
    const hasTransport = document.getElementById('chk-transport').checked;
    const hasFire = document.getElementById('chk-fire').checked;

    let rate = 0.03;
    if (type === 'goat') {
        rate = 0.07;
    } else {
        if (singleVal > 100000) rate = 0.04;
        else rate = 0.03;
    }

    const perAnimalBasePremium = singleVal * rate;
    let totalAnimalsBasePremium = perAnimalBasePremium * count;

    let extraCoverRate = 0;
    if (hasTransport) extraCoverRate += 0.15;
    if (hasFire) extraCoverRate += 0.10;

    totalAnimalsBasePremium += (totalAnimalsBasePremium * extraCoverRate);

    let discountPercent = 0;
    if (count >= 75) discountPercent = 0.15;
    else if (count >= 51) discountPercent = 0.125;
    else if (count >= 26) discountPercent = 0.10;
    else if (count >= 11) discountPercent = 0.05;

    const discountAmount = totalAnimalsBasePremium * discountPercent;
    const discountedAnimalsPremium = totalAnimalsBasePremium - discountAmount;

    const biogasPremium = Math.min(biogasVal, 75000) * 0.015;
    const shedPremium = Math.min(shedVal, 50000) * 0.025;
    const totalAddonPremium = biogasPremium + shedPremium;

    const policyFee = 100;
    const netPremium = Math.round(discountedAnimalsPremium + totalAddonPremium + policyFee);

    let payoutRate = 0.85;
    if (type === 'goat') payoutRate = 0.90;

    let claimPayout = singleVal * payoutRate;
    if (type !== 'goat' && singleVal > 200000) {
        claimPayout = singleVal * 0.75;
    }

    document.getElementById('ls-res-rate').textContent = `${(rate * 100).toFixed(1)}%`;
    document.getElementById('ls-res-per-animal-premium').textContent = `රු. ${Math.round(perAnimalBasePremium).toLocaleString()}/-`;
    document.getElementById('ls-res-total-animal-premium').textContent = `රු. ${Math.round(totalAnimalsBasePremium).toLocaleString()}/-`;
    document.getElementById('ls-res-discount-percent').textContent = `${(discountPercent * 100).toFixed(1)}%`;
    document.getElementById('ls-res-discount-val').textContent = `- රු. ${Math.round(discountAmount).toLocaleString()}/-`;
    document.getElementById('ls-res-addon-premium').textContent = `රු. ${Math.round(totalAddonPremium).toLocaleString()}/-`;
    document.getElementById('ls-res-net-premium').textContent = `රු. ${netPremium.toLocaleString()}/-`;
    document.getElementById('ls-res-claim-payout').textContent = `රු. ${Math.round(claimPayout).toLocaleString()}/-`;
}

function showCalc(calcId) {
    const pensionWrap = document.getElementById('calc-pension-wrapper');
    const livestockWrap = document.getElementById('calc-livestock-wrapper');
    const btnPension = document.getElementById('btn-calc-pension');
    const btnLivestock = document.getElementById('btn-calc-livestock');

    if (calcId === 'calc-pension-wrapper') {
        if (pensionWrap) pensionWrap.classList.remove('hidden');
        if (livestockWrap) livestockWrap.classList.add('hidden');
        if (btnPension) btnPension.classList.add('active');
        if (btnLivestock) btnLivestock.classList.remove('active');
    } else {
        if (livestockWrap) livestockWrap.classList.remove('hidden');
        if (pensionWrap) pensionWrap.classList.add('hidden');
        if (btnLivestock) btnLivestock.classList.add('active');
        if (btnPension) btnPension.classList.remove('active');
    }
}

/* ==========================================
   6. EMERGENCY CLAIM JUMP & DOWNLOAD MOCK
   ========================================== */
function initEmergencyJump() {
    const btnJump = document.getElementById('btn-jump-claim');
    if (btnJump) {
        btnJump.addEventListener('click', () => {
            switchTab('tab-livestock');
            setTimeout(() => {
                const target = document.querySelector('.claim-step-cards');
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
