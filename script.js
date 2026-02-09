// Data sektor
const sectors = {
    pangan: {
        name: 'Tanaman Pangan',
        icon: '🌾',
        komoditas: ['Padi', 'Jagung', 'Kedelai', 'Kacang Hijau', 'Kacang Tanah', 'Ubi Kayu']
    },
    hortikultura: {
        name: 'Hortikultura',
        icon: '🥬',
        komoditas: ['Cabe', 'Bawang Merah']
    },
    peternakan: {
        name: 'Peternakan',
        icon: '🐄',
        komoditas: ['Sapi Bali Jantan', 'Sapi Bali Betina', 'Babi', 'Ayam']
    },
    perkebunan: {
        name: 'Perkebunan',
        icon: '🌴',
        komoditas: []
    }
};

// Authentication state
let isLoggedIn = false;
let currentUser = null;

// Demo users (dalam praktik nyata, gunakan server backend)
const users = {
    'admin': '1234',
    'user': 'password'
};

// Registered users storage
let registeredUsers = {};

// Load registered users from localStorage
function loadRegisteredUsers() {
    const savedUsers = localStorage.getItem('registeredUsers');
    if (savedUsers) {
        try {
            registeredUsers = JSON.parse(savedUsers);
        } catch (e) {
            registeredUsers = {};
        }
    }
}

// Save registered users to localStorage
function saveRegisteredUsers() {
    localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
}

// Load registered users on startup
loadRegisteredUsers();

// Check login status dari localStorage
function checkLoginStatus() {
    const savedLogin = localStorage.getItem('userLogin');
    if (savedLogin) {
        try {
            const loginData = JSON.parse(savedLogin);
            isLoggedIn = loginData.isLoggedIn;
            currentUser = loginData.username;
            if (isLoggedIn) {
                if (document.title.includes('Kalkulator')) {
                    showSectorPage();
                } else {
                    showSectorPage();
                }
            }
        } catch (e) {
            isLoggedIn = false;
        }
    }
    if (!isLoggedIn && document.title.includes('Dashboard')) {
        window.location.href = 'index.html';
    }
}

// social login removed (Google/Facebook/Apple) — buttons and handlers were removed from the UI

// Handle Login
function handleLogin(event) {
    event.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const messageEl = document.getElementById('loginMessage');
    
    // Validasi credentials
    if ((registeredUsers[username] && registeredUsers[username].password === password) ||
        (users[username] && users[username] === password)) {
        isLoggedIn = true;
        currentUser = username;
        
        // Simpan ke localStorage
        localStorage.setItem('userLogin', JSON.stringify({
            isLoggedIn: true,
            username: username
        }));
        
        messageEl.textContent = '';
        messageEl.style.color = '#10b981';
        
        // Clear form
        document.getElementById('loginForm').reset();

        // Show sector selection page
        setTimeout(() => {
            showSectorPage();
        }, 500);
    } else {
        messageEl.textContent = '❌ Username atau password salah!';
        messageEl.style.color = '#ef4444';
        document.getElementById('password').value = '';
    }
}

// Handle Register
function handleRegister(event) {
    event.preventDefault();

    const username = document.getElementById('regUsername').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const password = document.getElementById('regPassword').value;
    const confirmPassword = document.getElementById('regConfirmPassword').value;
    const messageEl = document.getElementById('registerMessage');

    // Validation
    if (!username || !email || !password || !confirmPassword) {
        messageEl.textContent = '❌ Semua field harus diisi!';
        messageEl.style.color = '#ef4444';
        return;
    }

    if (username.length < 3) {
        messageEl.textContent = '❌ Username minimal 3 karakter!';
        messageEl.style.color = '#ef4444';
        return;
    }

    if (password.length < 6) {
        messageEl.textContent = '❌ Password minimal 6 karakter!';
        messageEl.style.color = '#ef4444';
        return;
    }

    if (password !== confirmPassword) {
        messageEl.textContent = '❌ Password dan konfirmasi password tidak cocok!';
        messageEl.style.color = '#ef4444';
        return;
    }

    // Check if username already exists
    if (registeredUsers[username]) {
        messageEl.textContent = '❌ Username sudah terdaftar!';
        messageEl.style.color = '#ef4444';
        return;
    }

    // Register user
    registeredUsers[username] = {
        password: password,
        email: email,
        createdAt: new Date().toISOString()
    };

    // Save to localStorage
    saveRegisteredUsers();

    messageEl.textContent = '✅ Registrasi berhasil! Mengarahkan ke halaman login...';
    messageEl.style.color = '#10b981';

    // Clear form
    document.getElementById('registerForm').reset();

    // Redirect to login.html after a short delay to show the message
    setTimeout(() => {
        window.location.href = 'login.html';
    }, 1500);
}

// Show Sector Page (setelah login)
function showSectorPage() {
    const loginPage = document.getElementById('loginPage');
    const registerPage = document.getElementById('registerPage');
    const sectorPage = document.getElementById('sectorSelectionPage');

    // Update username display
    document.getElementById('username-display').textContent = currentUser || 'User';

    loginPage.classList.remove('active');
    registerPage.classList.remove('active');
    sectorPage.classList.add('active');
}

// Show Register Page
function showRegisterPage() {
    const loginPage = document.getElementById('loginPage');
    const registerPage = document.getElementById('registerPage');

    loginPage.classList.remove('active');
    registerPage.classList.add('active');
}

// Show Login Page
function showLoginPage() {
    const loginPage = document.getElementById('loginPage');
    const registerPage = document.getElementById('registerPage');

    registerPage.classList.remove('active');
    loginPage.classList.add('active');
}

// Logout
function logout() {
    isLoggedIn = false;
    currentUser = null;
    calculationHistory = [];
    
    localStorage.removeItem('userLogin');
    localStorage.removeItem('calculationHistory');
    
    // Redirect to login page
    window.location.href = 'login.html';
}

// State aplikasi
let currentSector = null;
let formData = {
    namaKelompok: '',
    lokasi: '',
    jenisKomoditas: '',
    jenisVarietas: '',
    luasPanen: '',
    beratUbinan: '',
    jenisTernak: ''
};
let results = null;
let calculationHistory = [];

// Load history dari localStorage
function loadHistory() {
    const savedHistory = localStorage.getItem('calculationHistory');
    if (savedHistory) {
        try {
            calculationHistory = JSON.parse(savedHistory);
        } catch (e) {
            calculationHistory = [];
        }
    }
}

// Save history ke localStorage
function saveHistory() {
    localStorage.setItem('calculationHistory', JSON.stringify(calculationHistory));
}

// Load history saat aplikasi dimulai
loadHistory();

// DOM Elements
const sectorSelectionPage = document.getElementById('sectorSelectionPage');
const calculatorPage = document.getElementById('calculatorPage');
const sectorCards = document.querySelectorAll('.sector-card');
const backButton = document.getElementById('backButton');
const logoutBtn = document.getElementById('logoutBtn');
const calculateBtn = document.getElementById('calculateBtn');
const resetBtn = document.getElementById('resetBtn');
const resetBtn2 = document.getElementById('resetBtn2');
const copyBtn = document.getElementById('copyBtn');
const exportExcelBtn = document.getElementById('exportExcelBtn');
const exportPdfBtn = document.getElementById('exportPdfBtn');
const toggleHistoryBtn = document.getElementById('toggleHistoryBtn');
const historyPanel = document.getElementById('historyPanel');
const historyList = document.getElementById('historyList');

// Matikan tombol ekspor saat belum ada hasil
updateExportButtons();

// Event Listeners untuk Pilih Sektor
sectorCards.forEach(card => {
    card.addEventListener('click', () => {
        const sector = card.getAttribute('data-sector');
        selectSector(sector);
    });
});

// Event Listener Tombol Kembali
backButton.addEventListener('click', () => {
    currentSector = null;
    resetForm();
    sectorSelectionPage.classList.add('active');
    calculatorPage.classList.remove('active');
});

// Event Listener Tombol Logout
logoutBtn.addEventListener('click', logout);

// Event Listener Tombol Hitung
calculateBtn.addEventListener('click', handleCalculate);

// Event Listener Tombol Reset
resetBtn.addEventListener('click', resetForm);
resetBtn2.addEventListener('click', resetForm);

// Event Listener Tombol Salin
copyBtn.addEventListener('click', copyResults);

// Event Listener Tombol Ekspor
exportExcelBtn.addEventListener('click', exportToExcel);
exportPdfBtn.addEventListener('click', exportToPDF);

// Event Listener Tombol Toggle History
toggleHistoryBtn.addEventListener('click', () => {
    historyPanel.classList.toggle('collapsed');
});

// Fungsi Pilih Sektor
function selectSector(sector) {
    currentSector = sector;
    const sectorData = sectors[sector];
    
    // Update halaman
    sectorSelectionPage.classList.remove('active');
    calculatorPage.classList.add('active');
    
    // Update class untuk styling
    calculatorPage.className = 'page active ' + sector;
    
    // Update header
    document.getElementById('headerIcon').textContent = sectorData.icon;
    document.getElementById('sectorTitle').textContent = sectorData.name;
    document.getElementById('calcHeader').className = 'calc-header ' + sector;
    
    // Update form section class
    document.getElementById('formSection').className = 'form-section ' + sector;
    
    // Update button class
    document.getElementById('calculateBtn').className = 'btn-calculate ' + sector;
    
    // Update label dan visibility field
    if (sector === 'peternakan') {
        document.getElementById('labelNama').textContent = 'Nama Pemilik/Pelaku Usaha';
        document.getElementById('labelBerat').textContent = 'Berat Ternak (Kg)';
        document.getElementById('komoditasGroup').style.display = 'none';
        document.getElementById('jenisternakGroup').style.display = 'block';
        document.getElementById('varietasGroup').style.display = 'none';
        document.getElementById('luasPanenGroup').style.display = 'none';
        
        // Populate jenis ternak
        const selectTernak = document.getElementById('jenisTernak');
        selectTernak.innerHTML = '<option value="">Pilih Jenis Ternak</option>';
        sectorData.komoditas.forEach(k => {
            const option = document.createElement('option');
            option.value = k;
            option.textContent = k;
            selectTernak.appendChild(option);
        });
    } else {
        document.getElementById('labelNama').textContent = 'Nama Kelompok Tani';
        document.getElementById('labelBerat').textContent = 'Berat Ubinan (Kg)';
        document.getElementById('komoditasGroup').style.display = 'block';
        document.getElementById('jenisternakGroup').style.display = 'none';
        document.getElementById('varietasGroup').style.display = 'block';
        document.getElementById('luasPanenGroup').style.display = 'block';
        
        // Populate komoditas
        const selectKomoditas = document.getElementById('jenisKomoditas');
        if (sectorData.komoditas.length > 0) {
            selectKomoditas.innerHTML = '<option value="">Pilih Komoditas</option>';
            selectKomoditas.disabled = false;
            sectorData.komoditas.forEach(k => {
                const option = document.createElement('option');
                option.value = k;
                option.textContent = k;
                selectKomoditas.appendChild(option);
            });
        } else {
            selectKomoditas.innerHTML = '<option value="">Input Manual</option>';
            selectKomoditas.disabled = true;
        }
    }
    
    // Tampilkan history
    displayHistory();
}

// Fungsi Hitung
function handleCalculate() {
    // Ambil data form
    formData.namaKelompok = document.getElementById('namaKelompok').value;
    formData.lokasi = document.getElementById('lokasi').value;
    formData.jenisKomoditas = document.getElementById('jenisKomoditas').value;
    formData.jenisVarietas = document.getElementById('jenisVarietas').value;
    formData.luasPanen = document.getElementById('luasPanen').value;
    formData.beratUbinan = document.getElementById('beratUbinan').value;
    formData.jenisTernak = document.getElementById('jenisTernak').value;
    
    const beratUbinan = parseFloat(formData.beratUbinan);
    const luasPanen = parseFloat(formData.luasPanen);
    
    if (!beratUbinan) {
        alert('Mohon masukkan berat!');
        return;
    }
    
    if (currentSector !== 'peternakan' && !luasPanen) {
        alert('Mohon masukkan luas panen!');
        return;
    }
    
    let calculatedResults = null;
    
    if (currentSector === 'pangan') {
        switch(formData.jenisKomoditas) {
            case 'Padi':
                calculatedResults = calculatePadi(beratUbinan, luasPanen);
                break;
            case 'Jagung':
                calculatedResults = calculateJagung(beratUbinan, luasPanen);
                break;
            case 'Kedelai':
                calculatedResults = calculateKedelai(beratUbinan, luasPanen);
                break;
            case 'Kacang Hijau':
                calculatedResults = calculateKacangHijau(beratUbinan, luasPanen);
                break;
            case 'Kacang Tanah':
                calculatedResults = calculateKacangTanah(beratUbinan, luasPanen);
                break;
            case 'Ubi Kayu':
                calculatedResults = calculateUbiKayu(beratUbinan, luasPanen);
                break;
        }
    } else if (currentSector === 'hortikultura' || currentSector === 'perkebunan') {
        calculatedResults = calculateHortiPerkebunan(beratUbinan, luasPanen);
    } else if (currentSector === 'peternakan') {
        calculatedResults = calculatePeternakan(beratUbinan, formData.jenisTernak);
    }
    
    results = calculatedResults;
    displayResults();
}

// Fungsi Kalkulasi Padi
function calculatePadi(beratUbinan, luasPanen) {
    const gkp = beratUbinan * 16;
    const gkg = gkp * 0.8456;
    const beras = gkg * 0.6261;
    
    return {
        produktivitas: {
            'GKP': gkp.toFixed(2),
            'GKG': gkg.toFixed(2),
            'Beras': beras.toFixed(2)
        },
        produksi: {
            'GKP': (luasPanen * gkp).toFixed(2),
            'GKG': (luasPanen * gkg).toFixed(2),
            'Beras': (luasPanen * beras).toFixed(2)
        }
    };
}

// Fungsi Kalkulasi Jagung
function calculateJagung(beratUbinan, luasPanen) {
    const keringPanen = beratUbinan * 16;
    const ppilanKering = keringPanen * 0.5673;
    
    return {
        produktivitas: {
            'Kering Panen': keringPanen.toFixed(2),
            'Pipilan Kering': ppilanKering.toFixed(2)
        },
        produksi: {
            'Kering Panen': (luasPanen * keringPanen).toFixed(2),
            'Pipilan Kering': (luasPanen * ppilanKering).toFixed(2)
        }
    };
}

// Fungsi Kalkulasi Kedelai
function calculateKedelai(beratUbinan, luasPanen) {
    const polongPanen = beratUbinan * 16;
    const bijiKering = polongPanen * 0.369;
    
    return {
        produktivitas: {
            'Polong Panen': polongPanen.toFixed(2),
            'Biji Kering': bijiKering.toFixed(2)
        },
        produksi: {
            'Polong Panen': (luasPanen * polongPanen).toFixed(2),
            'Biji Kering': (luasPanen * bijiKering).toFixed(2)
        }
    };
}

// Fungsi Kalkulasi Kacang Hijau
function calculateKacangHijau(beratUbinan, luasPanen) {
    const polongKering = beratUbinan * 16;
    const bijiKering = polongKering * 0.67;
    
    return {
        produktivitas: {
            'Polong Kering': polongKering.toFixed(2),
            'Biji Kering': bijiKering.toFixed(2)
        },
        produksi: {
            'Polong Kering': (luasPanen * polongKering).toFixed(2),
            'Biji Kering': (luasPanen * bijiKering).toFixed(2)
        }
    };
}

// Fungsi Kalkulasi Kacang Tanah
function calculateKacangTanah(beratUbinan, luasPanen) {
    const glondonganBasah = beratUbinan * 16;
    const glondonganKering = glondonganBasah * 0.53;
    const bijiKering = glondonganKering * 0.32;
    
    return {
        produktivitas: {
            'Glondongan Basah': glondonganBasah.toFixed(2),
            'Glondongan Kering': glondonganKering.toFixed(2),
            'Biji Kering': bijiKering.toFixed(2)
        },
        produksi: {
            'Glondongan Basah': (luasPanen * glondonganBasah).toFixed(2),
            'Glondongan Kering': (luasPanen * glondonganKering).toFixed(2),
            'Biji Kering': (luasPanen * bijiKering).toFixed(2)
        }
    };
}

// Fungsi Kalkulasi Ubi Kayu
function calculateUbiKayu(beratUbinan, luasPanen) {
    const ubiBasah = beratUbinan * 16;
    const ubiLepasKulit = ubiBasah * 0.8;
    const gaplek = ubiLepasKulit * 0.36;
    const tepungKampung = gaplek * 0.265;
    
    return {
        produktivitas: {
            'Ubi Basah': ubiBasah.toFixed(2),
            'Ubi Lepas Kulit': ubiLepasKulit.toFixed(2),
            'Gaplek': gaplek.toFixed(2),
            'Tepung Kampung': tepungKampung.toFixed(2)
        },
        produksi: {
            'Ubi Basah': (luasPanen * ubiBasah).toFixed(2),
            'Ubi Lepas Kulit': (luasPanen * ubiLepasKulit).toFixed(2),
            'Gaplek': (luasPanen * gaplek).toFixed(2),
            'Tepung Kampung': (luasPanen * tepungKampung).toFixed(2)
        }
    };
}

// Fungsi Kalkulasi Hortikultura/Perkebunan
function calculateHortiPerkebunan(beratUbinan, luasPanen) {
    const produktivitas = beratUbinan * 16;
    
    return {
        produktivitas: {
            'Produk Segar': produktivitas.toFixed(2)
        },
        produksi: {
            'Produk Segar': (luasPanen * produktivitas).toFixed(2)
        }
    };
}

// Fungsi Kalkulasi Peternakan
function calculatePeternakan(beratTernak, jenisTernak) {
    let persenKarkas = 0;
    if (jenisTernak === 'Sapi Bali Jantan') persenKarkas = 0.50;
    else if (jenisTernak === 'Sapi Bali Betina') persenKarkas = 0.45;
    else if (jenisTernak === 'Ayam') persenKarkas = 0.75;
    else if (jenisTernak === 'Babi') persenKarkas = 0.70;
    
    const beratKarkas = beratTernak * persenKarkas;
    
    return {
        beratTernak: beratTernak.toFixed(2),
        persenKarkas: (persenKarkas * 100).toFixed(0),
        beratKarkas: beratKarkas.toFixed(2)
    };
}

// Fungsi Tampilkan Hasil
function displayResults() {
    document.getElementById('formSection').style.display = 'none';
    document.getElementById('resultsSection').style.display = 'block';
    
    // Display Input Data
    const inputDataSection = document.getElementById('inputDataSection');
    let inputHTML = `
        <div class="section-title">
            <span>📊</span>
            <h4>Data Input</h4>
        </div>
        <div class="data-grid">
    `;
    
    const colors = ['green', 'blue', 'purple', 'yellow', 'teal', 'rose'];
    let colorIndex = 0;
    
    inputHTML += `
        <div class="data-card ${colors[colorIndex++]}">
            <div class="data-label">${currentSector === 'peternakan' ? 'Kelompok/Pelaku' : 'Kelompok Tani'}:</div>
            <div class="data-value">${formData.namaKelompok}</div>
        </div>
        <div class="data-card ${colors[colorIndex++]}">
            <div class="data-label">Lokasi/Desa:</div>
            <div class="data-value">${formData.lokasi}</div>
        </div>
        <div class="data-card ${colors[colorIndex++]}">
            <div class="data-label">${currentSector === 'peternakan' ? 'Jenis Ternak' : 'Komoditas'}:</div>
            <div class="data-value">${currentSector === 'peternakan' ? formData.jenisTernak : formData.jenisKomoditas}</div>
        </div>
    `;
    
    if (currentSector !== 'peternakan') {
        inputHTML += `
            <div class="data-card ${colors[colorIndex++]}">
                <div class="data-label">Varietas:</div>
                <div class="data-value">${formData.jenisVarietas}</div>
            </div>
            <div class="data-card ${colors[colorIndex++]}">
                <div class="data-label">Luas Panen:</div>
                <div class="data-value">${formData.luasPanen} Ha</div>
            </div>
        `;
    }
    
    inputHTML += `
        <div class="data-card ${colors[colorIndex++]}">
            <div class="data-label">${currentSector === 'peternakan' ? 'Berat Ternak' : 'Berat Ubinan'}:</div>
            <div class="data-value">${formData.beratUbinan} Kg</div>
        </div>
    `;
    
    inputHTML += '</div>';
    inputDataSection.innerHTML = inputHTML;
    
    // Display Results Data
    const resultDataSection = document.getElementById('resultDataSection');
    let resultHTML = '';
    
    if (currentSector === 'peternakan') {
        resultHTML = `
            <div class="result-box green peternakan-results">
                <div class="section-title">
                    <span>🥩</span>
                    <h4>Hasil Perhitungan Karkas</h4>
                </div>
                <div class="result-item green">
                    <div class="result-row">
                        <span class="result-label">Berat Ternak:</span>
                        <span class="result-value">${results.beratTernak} Kg</span>
                    </div>
                </div>
                <div class="result-item green">
                    <div class="result-row">
                        <span class="result-label">Persentase Karkas:</span>
                        <span class="result-value">${results.persenKarkas}%</span>
                    </div>
                </div>
                <div class="result-item highlight">
                    <div class="result-row">
                        <span class="result-label">Berat Karkas:</span>
                        <span class="result-value">${results.beratKarkas} Kg</span>
                    </div>
                </div>
            </div>
        `;
    } else {
        resultHTML = `
            <div class="result-box green">
                <div class="section-title">
                    <span>🌾</span>
                    <h4>Angka Produktivitas</h4>
                </div>
        `;
        
        Object.entries(results.produktivitas).forEach(([key, value]) => {
            resultHTML += `
                <div class="result-item green">
                    <div class="result-row">
                        <span class="result-label">${key}:</span>
                        <span class="result-value green">${value} kuintal/Ha</span>
                    </div>
                </div>
            `;
        });
        
        resultHTML += '</div><div class="result-box blue"><div class="section-title"><span>📦</span><h4>Angka Produksi</h4></div>';
        
        Object.entries(results.produksi).forEach(([key, value]) => {
            resultHTML += `
                <div class="result-item blue">
                    <div class="result-row">
                        <span class="result-label">${key}:</span>
                        <span class="result-value blue">${value} kuintal</span>
                    </div>
                </div>
            `;
        });
        
        resultHTML += '</div>';
    }
    
    resultDataSection.innerHTML = resultHTML;
    
    // Tambah ke history
    addToHistory();
    // Aktifkan tombol ekspor
    updateExportButtons();
}

// Fungsi Tambah ke History
function addToHistory() {
    const historyItem = {
        id: Date.now(),
        timestamp: new Date().toLocaleString('id-ID'),
        sector: sectors[currentSector].name,
        namaKelompok: formData.namaKelompok,
        lokasi: formData.lokasi,
        komoditas: currentSector === 'peternakan' ? formData.jenisTernak : formData.jenisKomoditas,
        results: JSON.parse(JSON.stringify(results))
    };
    
    // Tambah di awal array
    calculationHistory.unshift(historyItem);
    
    // Batasi history ke 50 item terakhir
    if (calculationHistory.length > 50) {
        calculationHistory.pop();
    }
    
    // Simpan ke localStorage
    saveHistory();
    
    // Update tampilan history
    displayHistory();
}

// Fungsi Tampilkan History
function displayHistory() {
    const isEmpty = calculationHistory.length === 0;
    
    if (isEmpty) {
        historyList.innerHTML = '<p class="empty-history">Belum ada riwayat</p>';
        return;
    }
    
    let historyHTML = '';
    calculationHistory.forEach((item, index) => {
        historyHTML += `
            <div class="history-item">
                <div class="history-item-header">
                    <div class="history-item-info">
                        <div class="history-item-name">${item.namaKelompok || '(Tanpa Nama)'}</div>
                        <div class="history-item-time">${item.timestamp}</div>
                    </div>
                    <div class="history-item-sector">${item.sector}</div>
                </div>
                <div class="history-item-details">
                    <span class="history-badge">${item.komoditas}</span>
                    <span class="history-location">📍 ${item.lokasi || '-'}</span>
                </div>
                <div class="history-item-actions">
                    <button class="history-btn-load" onclick="loadFromHistory(${item.id})">Muat</button>
                    <button class="history-btn-delete" onclick="deleteFromHistory(${item.id})">Hapus</button>
                </div>
            </div>
        `;
    });
    
    historyList.innerHTML = historyHTML;
}

// Fungsi Muat dari History
function loadFromHistory(id) {
    const historyItem = calculationHistory.find(item => item.id === id);
    if (!historyItem) return;
    
    // Load data ke form
    document.getElementById('namaKelompok').value = historyItem.namaKelompok;
    document.getElementById('lokasi').value = historyItem.lokasi;
    
    if (currentSector === 'peternakan') {
        document.getElementById('jenisTernak').value = historyItem.komoditas;
    } else {
        document.getElementById('jenisKomoditas').value = historyItem.komoditas;
    }
    
    // Load formData
    formData.namaKelompok = historyItem.namaKelompok;
    formData.lokasi = historyItem.lokasi;
    if (currentSector === 'peternakan') {
        formData.jenisTernak = historyItem.komoditas;
    } else {
        formData.jenisKomoditas = historyItem.komoditas;
    }
    
    // Load results
    results = historyItem.results;
    
    // Tampilkan hasil tanpa menambah history
    displayResultsWithoutHistory();
    
    // Collapse history panel
    historyPanel.classList.add('collapsed');
    
    alert('Data berhasil dimuat dari riwayat!');
}

// Fungsi Tampilkan Hasil Tanpa Menambah History
function displayResultsWithoutHistory() {
    document.getElementById('formSection').style.display = 'none';
    document.getElementById('resultsSection').style.display = 'block';
    
    // Display Input Data
    const inputDataSection = document.getElementById('inputDataSection');
    let inputHTML = `
        <div class="section-title">
            <span>📊</span>
            <h4>Data Input</h4>
        </div>
        <div class="data-grid">
    `;
    
    const colors = ['green', 'blue', 'purple', 'yellow', 'teal', 'rose'];
    let colorIndex = 0;
    
    inputHTML += `
        <div class="data-card ${colors[colorIndex++]}">
            <div class="data-label">${currentSector === 'peternakan' ? 'Kelompok/Pelaku' : 'Kelompok Tani'}:</div>
            <div class="data-value">${formData.namaKelompok}</div>
        </div>
        <div class="data-card ${colors[colorIndex++]}">
            <div class="data-label">Lokasi/Desa:</div>
            <div class="data-value">${formData.lokasi}</div>
        </div>
        <div class="data-card ${colors[colorIndex++]}">
            <div class="data-label">${currentSector === 'peternakan' ? 'Jenis Ternak' : 'Komoditas'}:</div>
            <div class="data-value">${currentSector === 'peternakan' ? formData.jenisTernak : formData.jenisKomoditas}</div>
        </div>
    `;
    
    if (currentSector !== 'peternakan') {
        inputHTML += `
            <div class="data-card ${colors[colorIndex++]}">
                <div class="data-label">Varietas:</div>
                <div class="data-value">${formData.jenisVarietas}</div>
            </div>
            <div class="data-card ${colors[colorIndex++]}">
                <div class="data-label">Luas Panen:</div>
                <div class="data-value">${formData.luasPanen} Ha</div>
            </div>
        `;
    }
    
    inputHTML += `
        <div class="data-card ${colors[colorIndex++]}">
            <div class="data-label">${currentSector === 'peternakan' ? 'Berat Ternak' : 'Berat Ubinan'}:</div>
            <div class="data-value">${formData.beratUbinan} Kg</div>
        </div>
    `;
    
    inputHTML += '</div>';
    inputDataSection.innerHTML = inputHTML;
    
    // Display Results Data
    const resultDataSection = document.getElementById('resultDataSection');
    let resultHTML = '';
    
    if (currentSector === 'peternakan') {
        resultHTML = `
            <div class="result-box green peternakan-results">
                <div class="section-title">
                    <span>🥩</span>
                    <h4>Hasil Perhitungan Karkas</h4>
                </div>
                <div class="result-item green">
                    <div class="result-row">
                        <span class="result-label">Berat Ternak:</span>
                        <span class="result-value">${results.beratTernak} Kg</span>
                    </div>
                </div>
                <div class="result-item green">
                    <div class="result-row">
                        <span class="result-label">Persentase Karkas:</span>
                        <span class="result-value">${results.persenKarkas}%</span>
                    </div>
                </div>
                <div class="result-item highlight">
                    <div class="result-row">
                        <span class="result-label">Berat Karkas:</span>
                        <span class="result-value">${results.beratKarkas} Kg</span>
                    </div>
                </div>
            </div>
        `;
    } else {
        resultHTML = `
            <div class="result-box green">
                <div class="section-title">
                    <span>🌾</span>
                    <h4>Angka Produktivitas</h4>
                </div>
        `;
        
        Object.entries(results.produktivitas).forEach(([key, value]) => {
            resultHTML += `
                <div class="result-item green">
                    <div class="result-row">
                        <span class="result-label">${key}:</span>
                        <span class="result-value green">${value} kuintal/Ha</span>
                    </div>
                </div>
            `;
        });
        
        resultHTML += '</div><div class="result-box blue"><div class="section-title"><span>📦</span><h4>Angka Produksi</h4></div>';
        
        Object.entries(results.produksi).forEach(([key, value]) => {
            resultHTML += `
                <div class="result-item blue">
                    <div class="result-row">
                        <span class="result-label">${key}:</span>
                        <span class="result-value blue">${value} kuintal</span>
                    </div>
                </div>
            `;
        });
        
        resultHTML += '</div>';
    }
    
    resultDataSection.innerHTML = resultHTML;
    // Aktifkan tombol ekspor
    updateExportButtons();
}

// Fungsi Hapus dari History
function deleteFromHistory(id) {
    if (!confirm('Yakin ingin menghapus item ini dari riwayat?')) return;
    
    calculationHistory = calculationHistory.filter(item => item.id !== id);
    saveHistory();
    displayHistory();
}

// Fungsi Hapus Semua History
function clearAllHistory() {
    if (!confirm('Yakin ingin menghapus semua riwayat?')) return;
    
    calculationHistory = [];
    saveHistory();
    displayHistory();
}

// Fungsi Reset Form
function resetForm() {
    document.getElementById('namaKelompok').value = '';
    document.getElementById('lokasi').value = '';
    document.getElementById('jenisKomoditas').value = '';
    document.getElementById('jenisVarietas').value = '';
    document.getElementById('luasPanen').value = '';
    document.getElementById('beratUbinan').value = '';
    document.getElementById('jenisTernak').value = '';
    
    formData = {
        namaKelompok: '',
        lokasi: '',
        jenisKomoditas: '',
        jenisVarietas: '',
        luasPanen: '',
        beratUbinan: '',
        jenisTernak: ''
    };
    
    results = null;
    
    document.getElementById('formSection').style.display = 'block';
    document.getElementById('resultsSection').style.display = 'none';
    
    // Non-aktifkan tombol ekspor karena tidak ada hasil
    updateExportButtons();
}

function copyResults() {
    let text = '=== HASIL PERHITUNGAN PRODUKTIVITAS PERTANIAN ===\n\n';
    text += `Nama Kelompok Tani: ${formData.namaKelompok}\n`;
    text += `Lokasi/Desa: ${formData.lokasi}\n`;
    
    if (currentSector === 'peternakan') {
        text += `Jenis Ternak: ${formData.jenisTernak}\n`;
        text += `Berat Ternak: ${results.beratTernak} Kg\n\n`;
        text += 'HASIL PERHITUNGAN:\n';
        text += `Persentase Karkas: ${results.persenKarkas}%\n`;
        text += `Berat Karkas: ${results.beratKarkas} Kg\n`;
    } else {
        text += `Jenis Komoditas: ${formData.jenisKomoditas}\n`;
        text += `Jenis Varietas: ${formData.jenisVarietas}\n`;
        text += `Luas Panen: ${formData.luasPanen} Ha\n`;
        text += `Berat Ubinan: ${formData.beratUbinan} Kg\n\n`;
        text += 'PRODUKTIVITAS:\n';
        Object.entries(results.produktivitas).forEach(([key, value]) => {
            text += `${key}: ${value} kuintal/Ha\n`;
        });
        text += '\nPRODUKSI:\n';
        Object.entries(results.produksi).forEach(([key, value]) => {
            text += `${key}: ${value} kuintal\n`;
        });
    }
    
    navigator.clipboard.writeText(text).then(() => {
        alert('Hasil perhitungan berhasil disalin!');
    }).catch(err => {
        console.error('Gagal menyalin:', err);
        alert('Gagal menyalin hasil perhitungan');
    });
}

// Fungsi Ekspor ke Excel
function exportToExcel() {
    if (!results) {
        alert('Mohon lakukan perhitungan terlebih dahulu sebelum mengekspor.');
        return;
    }
    
    // Check if XLSX library is loaded
    if (typeof XLSX === 'undefined') {
        alert('Library XLSX belum dimuat. Mohon refresh halaman dan coba lagi.');
        console.error('XLSX library not loaded');
        return;
    }
    
    try {
        const wb = XLSX.utils.book_new();

        // Sheet 1: Laporan Utama
        const wsData = [];

        // Header dengan merge cells
        wsData.push(['LAPORAN HASIL PERHITUNGAN PRODUKTIVITAS PERTANIAN']);
        wsData.push(['Tanggal Cetak: ' + new Date().toLocaleDateString('id-ID')]);
        wsData.push(['Dinas Pertanian Kabupaten Buleleng']);
        wsData.push([]);

        // Data Input Section
        wsData.push(['DATA INPUT']);
        wsData.push(['Keterangan', 'Nilai']);
        wsData.push(['Nama Kelompok Tani', formData.namaKelompok || '-']);
        wsData.push(['Lokasi/Desa', formData.lokasi || '-']);
        wsData.push(['Sektor', sectors[currentSector] ? sectors[currentSector].name : '-']);

        if (currentSector === 'peternakan') {
            wsData.push(['Jenis Ternak', formData.jenisTernak || '-']);
            wsData.push(['Berat Ternak (Kg)', parseFloat(formData.beratUbinan) || 0]);
        } else {
            wsData.push(['Jenis Komoditas', formData.jenisKomoditas || '-']);
            wsData.push(['Jenis Varietas', formData.jenisVarietas || '-']);
            wsData.push(['Luas Panen (Ha)', parseFloat(formData.luasPanen) || 0]);
            wsData.push(['Berat Ubinan (Kg)', parseFloat(formData.beratUbinan) || 0]);
        }

        wsData.push([]);
        wsData.push(['HASIL PERHITUNGAN']);

        if (currentSector === 'peternakan') {
            wsData.push(['Keterangan', 'Nilai']);
            wsData.push(['Berat Ternak (Kg)', parseFloat(results.beratTernak) || 0]);
            wsData.push(['Persentase Karkas (%)', parseFloat(results.persenKarkas) || 0]);
            wsData.push(['Berat Karkas (Kg)', parseFloat(results.beratKarkas) || 0]);
        } else {
            // Produktivitas
            wsData.push(['PRODUKTIVITAS (kuintal/Ha)']);
            wsData.push(['Jenis', 'Nilai']);
            if (results.produktivitas) {
                Object.entries(results.produktivitas).forEach(([key, value]) => {
                    wsData.push([key, parseFloat(value) || 0]);
                });
            }

            wsData.push([]);
            // Produksi
            wsData.push(['PRODUKSI (kuintal)']);
            wsData.push(['Jenis', 'Nilai']);
            if (results.produksi) {
                Object.entries(results.produksi).forEach(([key, value]) => {
                    wsData.push([key, parseFloat(value) || 0]);
                });
            }
        }

        const ws = XLSX.utils.aoa_to_sheet(wsData);

        // Set column widths
        ws['!cols'] = [
            { wch: 35 }, // Column A
            { wch: 25 }  // Column B
        ];

        // Add merges for header
        ws['!merges'] = [
            { s: { r: 0, c: 0 }, e: { r: 0, c: 1 } }, // Merge title row
            { s: { r: 1, c: 0 }, e: { r: 1, c: 1 } }, // Merge tanggal row
            { s: { r: 2, c: 0 }, e: { r: 2, c: 1 } }  // Merge subtitle row
        ];

        // Style the cells
        const range = XLSX.utils.decode_range(ws['!ref']);
        for (let row = range.s.r; row <= range.e.r; row++) {
            for (let col = range.s.c; col <= range.e.c; col++) {
                const cellAddress = XLSX.utils.encode_cell({ r: row, c: col });
                if (!ws[cellAddress]) continue;

                if (!ws[cellAddress].s) ws[cellAddress].s = {};
                // Add borders
                ws[cellAddress].s.border = {
                    top: { style: 'thin', color: { rgb: '000000' } },
                    bottom: { style: 'thin', color: { rgb: '000000' } },
                    left: { style: 'thin', color: { rgb: '000000' } },
                    right: { style: 'thin', color: { rgb: '000000' } }
                };
                // Number format for numbers
                if (typeof ws[cellAddress].v === 'number') {
                    ws[cellAddress].s.numFmt = '0.00';
                }
                // Header styling
                if (row === 0 || row === 1 || row === 2) {
                    ws[cellAddress].s.font = { bold: true, sz: row === 0 ? 14 : 12 };
                    ws[cellAddress].s.alignment = { horizontal: 'center' };
                }
                // Section headers
                if (ws[cellAddress].v === 'DATA INPUT' || ws[cellAddress].v === 'HASIL PERHITUNGAN' ||
                    ws[cellAddress].v === 'PRODUKTIVITAS (kuintal/Ha)' || ws[cellAddress].v === 'PRODUKSI (kuintal)') {
                    ws[cellAddress].s.font = { bold: true, sz: 12 };
                    ws[cellAddress].s.fill = { fgColor: { rgb: 'FFE6E6FA' } };
                }
                // Data headers
                if (ws[cellAddress].v === 'Keterangan' || ws[cellAddress].v === 'Nilai' ||
                    ws[cellAddress].v === 'Jenis') {
                    ws[cellAddress].s.font = { bold: true };
                    ws[cellAddress].s.fill = { fgColor: { rgb: 'FFF0F0F0' } };
                }
            }
        }

        XLSX.utils.book_append_sheet(wb, ws, 'Laporan Utama');

        // Sheet 2: Ringkasan (untuk data numerik saja)
        if (currentSector !== 'peternakan') {
            const summaryData = [
                ['RINGKASAN PERHITUNGAN'],
                ['Dinas Pertanian Kabupaten Buleleng'],
                [],
                ['Data Input'],
                ['Nama Kelompok', formData.namaKelompok || '-'],
                ['Lokasi', formData.lokasi || '-'],
                ['Komoditas', formData.jenisKomoditas || '-'],
                ['Luas Panen (Ha)', parseFloat(formData.luasPanen) || 0],
                ['Berat Ubinan (Kg)', parseFloat(formData.beratUbinan) || 0],
                [],
                ['Hasil Perhitungan'],
                ['Jenis', 'Produktivitas (kuintal/Ha)', 'Produksi (kuintal)']
            ];

            if (results.produktivitas && results.produksi) {
                Object.keys(results.produktivitas).forEach(key => {
                    summaryData.push([
                        key,
                        parseFloat(results.produktivitas[key]) || 0,
                        parseFloat(results.produksi[key]) || 0
                    ]);
                });
            }

            const wsSummary = XLSX.utils.aoa_to_sheet(summaryData);
            wsSummary['!cols'] = [
                { wch: 25 },
                { wch: 25 },
                { wch: 20 }
            ];

            // Style the summary cells
            const rangeSummary = XLSX.utils.decode_range(wsSummary['!ref']);
            for (let row = rangeSummary.s.r; row <= rangeSummary.e.r; row++) {
                for (let col = rangeSummary.s.c; col <= rangeSummary.e.c; col++) {
                    const cellAddress = XLSX.utils.encode_cell({ r: row, c: col });
                    if (!wsSummary[cellAddress]) continue;

                    if (!wsSummary[cellAddress].s) wsSummary[cellAddress].s = {};
                    // Add borders
                    wsSummary[cellAddress].s.border = {
                        top: { style: 'thin', color: { rgb: '000000' } },
                        bottom: { style: 'thin', color: { rgb: '000000' } },
                        left: { style: 'thin', color: { rgb: '000000' } },
                        right: { style: 'thin', color: { rgb: '000000' } }
                    };
                    // Number format for numbers
                    if (typeof wsSummary[cellAddress].v === 'number') {
                        wsSummary[cellAddress].s.numFmt = '0.00';
                    }
                    // Header styling
                    if (row === 0 || row === 1) {
                        wsSummary[cellAddress].s.font = { bold: true, sz: 12 };
                        wsSummary[cellAddress].s.alignment = { horizontal: 'center' };
                    }
                    // Section headers
                    if (wsSummary[cellAddress].v === 'RINGKASAN PERHITUNGAN' || wsSummary[cellAddress].v === 'Dinas Pertanian Kabupaten Buleleng' ||
                        wsSummary[cellAddress].v === 'Data Input' || wsSummary[cellAddress].v === 'Hasil Perhitungan' ||
                        wsSummary[cellAddress].v === 'Jenis' || wsSummary[cellAddress].v === 'Produktivitas (kuintal/Ha)' || wsSummary[cellAddress].v === 'Produksi (kuintal)') {
                        wsSummary[cellAddress].s.font = { bold: true };
                        wsSummary[cellAddress].s.fill = { fgColor: { rgb: 'FFF0F0F0' } };
                    }
                }
            }

            XLSX.utils.book_append_sheet(wb, wsSummary, 'Ringkasan');
        }

        const safeName = (formData.namaKelompok || 'Laporan').toString().replace(/\s+/g, '_').replace(/[^a-zA-Z0-9_\-\.]/g, '');
        const fileName = `Laporan_Produktivitas_${safeName}_${new Date().getTime()}.xlsx`;
        try {
            const wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
            const blob = new Blob([wbout], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = fileName;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            alert('File Excel berhasil diunduh!');
        } catch (err) {
            console.error('Error saat menyimpan file:', err);
            alert('Terjadi kesalahan saat menyimpan file Excel: ' + err.message);
        }
    } catch (err) {
        console.error('Error saat ekspor Excel:', err);
        alert('Terjadi kesalahan saat mengekspor ke Excel: ' + err.message);
    }
}

// Fungsi Ekspor ke PDF
function exportToPDF() {
    if (!results) {
        alert('Mohon lakukan perhitungan terlebih dahulu sebelum mengekspor.');
        return;
    }
    
    // Check if jsPDF library is loaded
    if (typeof window.jspdf === 'undefined' && typeof jsPDF === 'undefined') {
        // Fallback to html2pdf if jsPDF not available
        exportToPDFWithHtml2pdf();
        return;
    }

    try {
        // Use jsPDF directly for better control
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF('p', 'mm', 'a4');
        
        const pageWidth = doc.internal.pageSize.getWidth();
        const margin = 15;
        let yPos = 20;
        
        // Header
        doc.setFontSize(16);
        doc.setFont('helvetica', 'bold');
        doc.text('LAPORAN HASIL PERHITUNGAN', pageWidth / 2, yPos, { align: 'center' });
        yPos += 7;
        doc.text('PRODUKTIVITAS PERTANIAN', pageWidth / 2, yPos, { align: 'center' });
        yPos += 7;
        doc.setFontSize(11);
        doc.setFont('helvetica', 'normal');
        doc.text('Dinas Pertanian Kabupaten Buleleng', pageWidth / 2, yPos, { align: 'center' });
        yPos += 10;
        
        // Line separator
        doc.setLineWidth(0.5);
        doc.line(margin, yPos, pageWidth - margin, yPos);
        yPos += 10;
        
        // Data Input Section
        doc.setFontSize(12);
        doc.setFont('helvetica', 'bold');
        doc.text('Data Input', margin, yPos);
        yPos += 8;
        
        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        
        const inputData = [
            ['Nama Kelompok Tani', formData.namaKelompok || '-'],
            ['Lokasi/Desa', formData.lokasi || '-'],
            ['Sektor', sectors[currentSector] ? sectors[currentSector].name : '-']
        ];
        
        if (currentSector === 'peternakan') {
            inputData.push(['Jenis Ternak', formData.jenisTernak || '-']);
            inputData.push(['Berat Ternak (Kg)', formData.beratUbinan || '-']);
        } else {
            inputData.push(['Jenis Komoditas', formData.jenisKomoditas || '-']);
            inputData.push(['Jenis Varietas', formData.jenisVarietas || '-']);
            inputData.push(['Luas Panen (Ha)', formData.luasPanen || '-']);
            inputData.push(['Berat Ubinan (Kg)', formData.beratUbinan || '-']);
        }
        
        inputData.forEach(([label, value]) => {
            doc.setFont('helvetica', 'bold');
            doc.text(label, margin, yPos);
            doc.setFont('helvetica', 'normal');
            doc.text(': ' + value, margin + 55, yPos);
            yPos += 6;
        });
        
        yPos += 5;
        
        // Results Section
        doc.setFontSize(12);
        doc.setFont('helvetica', 'bold');
        doc.text('Hasil Perhitungan', margin, yPos);
        yPos += 8;
        
        doc.setFontSize(10);
        
        if (currentSector === 'peternakan') {
            // Peternakan results
            doc.setFont('helvetica', 'normal');
            doc.text('Persentase Karkas (%)', margin, yPos);
            doc.text(': ' + (results.persenKarkas || '-'), margin + 55, yPos);
            yPos += 6;
            doc.text('Berat Karkas (Kg)', margin, yPos);
            doc.text(': ' + (results.beratKarkas || '-'), margin + 55, yPos);
            yPos += 6;
        } else {
            // Produktivitas
            doc.setFont('helvetica', 'bold');
            doc.setTextColor(5, 150, 105); // Green color
            doc.text('Produktivitas (kuintal/Ha)', margin, yPos);
            yPos += 6;
            doc.setTextColor(0, 0, 0);
            doc.setFont('helvetica', 'normal');
            
            if (results.produktivitas) {
                Object.entries(results.produktivitas).forEach(([key, value]) => {
                    doc.text(key, margin + 5, yPos);
                    doc.text(': ' + value, margin + 55, yPos);
                    yPos += 6;
                });
            }
            
            yPos += 3;
            
            // Produksi
            doc.setFont('helvetica', 'bold');
            doc.setTextColor(37, 99, 235); // Blue color
            doc.text('Produksi (kuintal)', margin, yPos);
            yPos += 6;
            doc.setTextColor(0, 0, 0);
            doc.setFont('helvetica', 'normal');
            
            if (results.produksi) {
                Object.entries(results.produksi).forEach(([key, value]) => {
                    doc.text(key, margin + 5, yPos);
                    doc.text(': ' + value, margin + 55, yPos);
                    yPos += 6;
                });
            }
        }
        
        yPos += 10;
        
        // Footer
        doc.setLineWidth(0.3);
        doc.line(margin, yPos, pageWidth - margin, yPos);
        yPos += 8;
        doc.setFontSize(9);
        doc.setTextColor(107, 114, 128);
        doc.text('Tanggal Cetak: ' + new Date().toLocaleDateString('id-ID'), pageWidth - margin, yPos, { align: 'right' });
        
        // Save the PDF
        const safeBase = (formData.namaKelompok || 'Laporan').toString().replace(/\s+/g, '_').replace(/[^a-zA-Z0-9_\-\.]/g, '');
        doc.save(`Laporan_Produktivitas_${safeBase}_${new Date().getTime()}.pdf`);
        
        alert('File PDF berhasil diunduh!');
    } catch (err) {
        console.error('Error saat ekspor PDF dengan jsPDF:', err);
        // Fallback to html2pdf
        exportToPDFWithHtml2pdf();
    }
}

// Fallback function using html2pdf
function exportToPDFWithHtml2pdf() {
    if (typeof html2pdf === 'undefined') {
        alert('Library PDF belum dimuat. Mohon refresh halaman dan coba lagi.');
        console.error('html2pdf library not loaded');
        return;
    }
    
    try {
        const safeBase = (formData.namaKelompok || 'Laporan').toString().replace(/\s+/g, '_').replace(/[^a-zA-Z0-9_\-\.]/g, '');
        const opt = {
            margin: 10,
            filename: `Laporan_Produktivitas_${safeBase}_${new Date().getTime()}.pdf`,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: {
                scale: 3,
                useCORS: true,
                logging: false,
                letterRendering: true,
                allowTaint: false
            },
            jsPDF: { orientation: 'portrait', unit: 'mm', format: 'a4' }
        };
        
        // Buat konten PDF
        const pdfContent = document.createElement('div');
        pdfContent.style.padding = '20px';
        pdfContent.style.fontFamily = 'Times New Roman, serif';
        pdfContent.style.backgroundColor = '#ffffff';
        pdfContent.style.color = '#000000';
        pdfContent.style.fontSize = '14px';
        pdfContent.style.width = '210mm';
        pdfContent.style.minHeight = '297mm';
        
        let content = '<h2 style="text-align: center; margin-bottom: 5px; color: #1f2937; font-family: Times New Roman, serif;">LAPORAN HASIL PERHITUNGAN PRODUKTIVITAS PERTANIAN</h2>';
        content += '<p style="text-align: center; margin: 0; color: #4b5563; font-family: Times New Roman, serif;">Dinas Pertanian Kabupaten Buleleng</p>';
        content += '<hr style="border: 1px solid #e5e7eb; margin: 15px 0;">';

        content += '<h3 style="color: #1f2937; margin-bottom: 10px; font-family: Times New Roman, serif;">Data Input</h3>';
        content += '<table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; font-family: Times New Roman, serif;">';
        content += '<tr><td style="padding: 8px; width: 40%;"><b>Nama Kelompok Tani</b></td><td style="padding: 8px;">: ' + (formData.namaKelompok || '-') + '</td></tr>';
        content += '<tr><td style="padding: 8px;"><b>Lokasi/Desa</b></td><td style="padding: 8px;">: ' + (formData.lokasi || '-') + '</td></tr>';
        content += '<tr><td style="padding: 8px;"><b>Sektor</b></td><td style="padding: 8px;">: ' + (sectors[currentSector] ? sectors[currentSector].name : '-') + '</td></tr>';
        
        if (currentSector === 'peternakan') {
            content += '<tr><td style="padding: 8px;"><b>Jenis Ternak</b></td><td style="padding: 8px;">: ' + (formData.jenisTernak || '-') + '</td></tr>';
            content += '<tr><td style="padding: 8px;"><b>Berat Ternak (Kg)</b></td><td style="padding: 8px;">: ' + (formData.beratUbinan || '-') + '</td></tr>';
        } else {
            content += '<tr><td style="padding: 8px;"><b>Jenis Komoditas</b></td><td style="padding: 8px;">: ' + (formData.jenisKomoditas || '-') + '</td></tr>';
            content += '<tr><td style="padding: 8px;"><b>Jenis Varietas</b></td><td style="padding: 8px;">: ' + (formData.jenisVarietas || '-') + '</td></tr>';
            content += '<tr><td style="padding: 8px;"><b>Luas Panen (Ha)</b></td><td style="padding: 8px;">: ' + (formData.luasPanen || '-') + '</td></tr>';
            content += '<tr><td style="padding: 8px;"><b>Berat Ubinan (Kg)</b></td><td style="padding: 8px;">: ' + (formData.beratUbinan || '-') + '</td></tr>';
        }
        content += '</table>';
        
        content += '<h3 style="color: #1f2937; margin-bottom: 10px; font-family: Times New Roman, serif;">Hasil Perhitungan</h3>';
        if (currentSector === 'peternakan') {
            content += '<table style="width: 100%; border-collapse: collapse; font-family: Times New Roman, serif;">';
            content += '<tr style="background-color: #f3f4f6;"><th style="padding: 10px; text-align: left; border: 1px solid #d1d5db;">Keterangan</th><th style="padding: 10px; text-align: left; border: 1px solid #d1d5db;">Nilai</th></tr>';
            content += '<tr><td style="padding: 10px; border: 1px solid #d1d5db;">Persentase Karkas (%)</td><td style="padding: 10px; border: 1px solid #d1d5db;">' + (results.persenKarkas || '-') + '</td></tr>';
            content += '<tr><td style="padding: 10px; border: 1px solid #d1d5db;">Berat Karkas (Kg)</td><td style="padding: 10px; border: 1px solid #d1d5db;">' + (results.beratKarkas || '-') + '</td></tr>';
            content += '</table>';
        } else {
            content += '<h4 style="color: #059669; margin: 15px 0 10px 0; font-family: Times New Roman, serif;">Produktivitas (kuintal/Ha)</h4>';
            content += '<table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; font-family: Times New Roman, serif;">';
            content += '<tr style="background-color: #dcfce7;"><th style="padding: 10px; text-align: left; border: 1px solid #86efac;">Jenis</th><th style="padding: 10px; text-align: left; border: 1px solid #86efac;">Nilai</th></tr>';
            if (results.produktivitas) {
                Object.entries(results.produktivitas).forEach(([key, value]) => {
                    content += '<tr><td style="padding: 10px; border: 1px solid #d1d5db;">' + key + '</td><td style="padding: 10px; border: 1px solid #d1d5db;">' + value + '</td></tr>';
                });
            }
            content += '</table>';

            content += '<h4 style="color: #2563eb; margin: 15px 0 10px 0; font-family: Times New Roman, serif;">Produksi (kuintal)</h4>';
            content += '<table style="width: 100%; border-collapse: collapse; font-family: Times New Roman, serif;">';
            content += '<tr style="background-color: #dbeafe;"><th style="padding: 10px; text-align: left; border: 1px solid #93c5fd;">Jenis</th><th style="padding: 10px; text-align: left; border: 1px solid #93c5fd;">Nilai</th></tr>';
            if (results.produksi) {
                Object.entries(results.produksi).forEach(([key, value]) => {
                    content += '<tr><td style="padding: 10px; border: 1px solid #d1d5db;">' + key + '</td><td style="padding: 10px; border: 1px solid #d1d5db;">' + value + '</td></tr>';
                });
            }
            content += '</table>';
        }

        content += '<hr style="border: 1px solid #e5e7eb; margin-top: 30px;">';
        content += '<p style="text-align: right; font-size: 12px; margin-top: 20px; color: #6b7280; font-family: Times New Roman, serif;">Tanggal Cetak: ' + new Date().toLocaleDateString('id-ID') + '</p>';
        
        pdfContent.innerHTML = content;
        
        // Temporarily append to body for rendering
        document.body.appendChild(pdfContent);
        
        html2pdf().set(opt).from(pdfContent).save().then(() => {
            // Remove temporary element
            document.body.removeChild(pdfContent);
            alert('File PDF berhasil diunduh!');
        }).catch((err) => {
            document.body.removeChild(pdfContent);
            console.error('Error generating PDF:', err);
            alert('Terjadi kesalahan saat membuat PDF: ' + err.message);
        });
    } catch (err) {
        console.error('Error saat ekspor PDF:', err);
        alert('Terjadi kesalahan saat mengekspor ke PDF: ' + err.message);
    }
}

// Mengaktifkan / menonaktifkan tombol ekspor berdasarkan ada/tidaknya hasil
function updateExportButtons() {
    try {
        const enabled = !!results;
        if (typeof exportExcelBtn !== 'undefined' && exportExcelBtn) exportExcelBtn.disabled = !enabled;
        if (typeof exportPdfBtn !== 'undefined' && exportPdfBtn) exportPdfBtn.disabled = !enabled;
    } catch (e) {
        console.warn('updateExportButtons error', e);
    }
}

// Event listeners untuk navigasi
document.addEventListener('DOMContentLoaded', function() {
    // Link ke halaman registrasi dari login - sekarang menggunakan navigasi normal ke daftar.html
    // const registerLink = document.querySelector('#loginPage .login-info a');
    // if (registerLink) {
    //     registerLink.addEventListener('click', function(e) {
    //         e.preventDefault();
    //         showRegisterPage();
    //     });
    // }

    // Link ke halaman login dari registrasi - sekarang menggunakan navigasi normal ke index.html
    // const loginLink = document.querySelector('#registerPage .login-info a');
    // if (loginLink) {
    //     loginLink.addEventListener('click', function(e) {
    //         e.preventDefault();
    //         showLoginPage();
    //     });
    // }
});

// Check login status saat halaman dimuat
checkLoginStatus();