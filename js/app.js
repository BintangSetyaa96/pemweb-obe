// js/app.js
import { ringkasInventaris, cariAlatById, formatRingkasanAlat } from './utils.js';

// Data Inventaris Awal (Modul 4 & 5)
const komponenLacuba = [
    { id: 1, nama: 'LED Underwater', kategori: 'Pencahayaan', jumlah: 1, kondisi: 'Baik', lokasi: 'Pesisir Amal' },
    { id: 2, nama: 'ESP32', kategori: 'Mikrokontroler', jumlah: 1, kondisi: 'Baik', lokasi: 'Pesisir Amal' },
    { id: 3, nama: 'RTC DS3231', kategori: 'Timer/Modul', jumlah: 1, kondisi: 'Baik', lokasi: 'Pesisir Amal' },
    { id: 4, nama: 'Baterai 18650', kategori: 'Power Supply', jumlah: 4, kondisi: 'Perlu Cek', lokasi: 'Pesisir Amal' },
    { id: 5, nama: 'Relay', kategori: 'Mikrokontroler', jumlah: 1, kondisi: 'Baik', lokasi: 'Pesisir Amal' }
];

// Seleksi Elemen DOM
const daftar = document.querySelector('#daftar-alat');
const tombolFilter = document.querySelectorAll('[data-filter]');
const searchInput = document.querySelector('#search');
const limitSelect = document.querySelector('#limit');

const panelDetail = document.querySelector('#panel-detail');
const detailNama = document.querySelector('#detail-nama');
const detailRingkasan = document.querySelector('#detail-ringkasan');
const btnTutupDetail = document.querySelector('#btn-tutup-detail');

// State Aplikasi Modul 5
let filterAktif = 'Semua';
let kataKunci = '';

// Ambil preferensi limit dari localStorage saat awal load
let limitAktif = Number(localStorage.getItem('limit') ?? '5');
if (limitSelect) {
    limitSelect.value = String(limitAktif);
}

// -------------------------------------------------------------------------
// FUNGSI RENDER ITEMS DOM (Modul 5)
// -------------------------------------------------------------------------
function renderItems(items) {
    if (!daftar) return;
    daftar.replaceChildren();

    if (items.length === 0) {
        const pesanKosong = document.createElement('p');
        pesanKosong.textContent = 'Alat tidak ditemukan.';
        pesanKosong.style.color = 'var(--text-muted)';
        daftar.append(pesanKosong);
        return;
    }

    const itemsTerbatas = items.slice(0, limitAktif);

    for (const item of itemsTerbatas) {
        const article = document.createElement('article');
        article.className = 'card';

        const title = document.createElement('h3');
        title.textContent = item.nama;

        const info = document.createElement('p');
        info.textContent = `${item.kategori} - ${item.jumlah} unit - ${item.kondisi}`;

        const btnDetail = document.createElement('button');
        btnDetail.type = 'button';
        btnDetail.className = 'btn-filter';
        btnDetail.style.marginTop = '0.5rem';
        btnDetail.textContent = 'Detail';
        btnDetail.dataset.detail = item.id;

        article.append(title, info, btnDetail);
        daftar.append(article);
    }
}

function updateDisplay() {
    let hasil = komponenLacuba;
    if (filterAktif !== 'Semua') {
        hasil = hasil.filter(item => item.kondisi === filterAktif);
    }
    if (kataKunci.trim() !== '') {
        hasil = hasil.filter(item => item.nama.toLowerCase().includes(kataKunci.toLowerCase()));
    }
    renderItems(hasil);
}

// Event Listeners Filter & Search (Modul 5)
if (searchInput) {
    searchInput.addEventListener('input', (event) => {
        kataKunci = event.target.value;
        updateDisplay();
    });
}

tombolFilter.forEach(button => {
    button.addEventListener('click', () => {
        filterAktif = button.dataset.filter;
        updateDisplay();
    });
});

if (daftar) {
    daftar.addEventListener('click', (event) => {
        const button = event.target.closest('[data-detail]');
        if (!button) return;

        const id = Number(button.dataset.detail);
        const itemDitemukan = cariAlatById(komponenLacuba, id);

        if (itemDitemukan && panelDetail) {
            detailNama.textContent = itemDitemukan.nama;
            detailRingkasan.textContent = formatRingkasanAlat(itemDitemukan);
            panelDetail.style.display = 'block';
        }
    });
}

if (btnTutupDetail) {
    btnTutupDetail.addEventListener('click', () => {
        panelDetail.style.display = 'none';
    });
}

if (limitSelect) {
    limitSelect.addEventListener('change', () => {
        limitAktif = Number(limitSelect.value);
        localStorage.setItem('limit', limitSelect.value);
        updateDisplay();
    });
}

// Switcher Tema (Modul 5)
const themeButton = document.querySelector('#theme-button');
const savedTheme = localStorage.getItem('theme') ?? 'light';
document.documentElement.dataset.theme = savedTheme;

if (themeButton) {
    themeButton.addEventListener('click', () => {
        const currentTheme = document.documentElement.dataset.theme;
        const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.dataset.theme = nextTheme;
        localStorage.setItem('theme', nextTheme);
    });
}

// Render Awal
updateDisplay();


// =========================================================================
// [TUGAS OBE MODUL 6]: IMPLEMENTASI VALIDASI AKSESIBEL & 6+ ATURAN BISNIS
// =========================================================================

const formAlat = document.querySelector('#form-alat');
const statusForm = document.querySelector('#form-status');
const previewPanel = document.querySelector('#preview-data');
const previewContent = document.querySelector('#preview-content');

// Daftar Kategori Resmi Sistem
const KATEGORI_TERSEDIA = [
    'Pencahayaan',
    'Mikrokontroler',
    'Timer/Modul',
    'Power Supply',
    'Audio/Sonar'
];

// [TUGAS OBE MODUL 6 - ATURAN BISNIS & INPUT HANDLING]: Fungsi validateForm(formData)
function validateForm(data) {
    const errors = {};

    // Input Handling: Sanitasi awal dan normalisasi string (.trim())
    const nama = String(data.get('nama') ?? '').trim();
    const kategori = String(data.get('kategori') ?? '').trim();
    const jumlahRaw = data.get('jumlah');
    const jumlah = Number(jumlahRaw);
    const kondisi = String(data.get('kondisi') ?? '').trim();
    const tanggal = String(data.get('tanggal') ?? '').trim();

    // Aturan 1: Nama alat wajib diisi dan minimal 3 karakter (Pesan Berbeda)
    if (!nama) {
        errors.nama = 'Nama alat wajib diisi (tidak boleh kosong).';
    } else if (nama.length < 3) {
        errors.nama = 'Format nama alat tidak valid (minimal 3 karakter).';
    }

    // Aturan 2: Kategori wajib dipilih dan harus terdaftar di KATEGORI_TERSEDIA
    if (!kategori) {
        errors.kategori = 'Kategori alat wajib dipilih.';
    } else if (!KATEGORI_TERSEDIA.includes(kategori)) {
        errors.kategori = 'Pilihan kategori tidak valid / tidak terdaftar dalam sistem.';
    }

    // Aturan 3: Jumlah unit wajib diisi, bilangan bulat (integer), dan minimal 0 unit (Constraint Check)
    if (jumlahRaw === null || jumlahRaw === '') {
        errors.jumlah = 'Jumlah unit wajib diisi (tidak boleh kosong).';
    } else if (!Number.isInteger(jumlah) || jumlah < 0) {
        errors.jumlah = 'Format jumlah tidak valid (harus berupa bilangan bulat 0 atau lebih).';
    } else if (jumlah > 100) {
        // Edge case handling: jumlah berlebihan
        errors.jumlah = 'Jumlah unit melebihi batas maksimal pengadaan (maksimal 100 unit).';
    }

    // Aturan 4: Kondisi alat wajib dipilih dari opsi yang sah
    if (!kondisi) {
        errors.kondisi = 'Kondisi alat wajib dipilih.';
    }

    // Aturan 5 & 6: Tanggal wajib diisi, format valid, dan tidak boleh melebihi tanggal hari ini
    if (!tanggal) {
        errors.tanggal = 'Tanggal perolehan wajib diisi (tidak boleh kosong).';
    } else {
        const inputDate = new Date(tanggal);
        const today = new Date();
        today.setHours(0, 0, 0, 0); // Reset waktu untuk membandingkan tanggal saja

        if (isNaN(inputDate.getTime())) {
            errors.tanggal = 'Format tanggal perolehan tidak valid.';
        } else if (inputDate > today) {
            errors.tanggal = 'Tanggal perolehan tidak boleh melebihi tanggal hari ini.';
        }
    }

    return errors;
}

// [TUGAS OBE MODUL 6 - SUBMIT HANDLER & UX ACCESSIBILITY]
if (formAlat) {
    formAlat.addEventListener('submit', event => {
        // Mencegah pengiriman data/reload otomatis ke server
        event.preventDefault();

        const data = new FormData(formAlat);
        const errors = validateForm(data);

        // Reset state error dan atribut aksesibilitas sebelumnya
        document.querySelectorAll('.error').forEach(el => el.textContent = '');
        formAlat.querySelectorAll('[aria-invalid="true"]').forEach(el => el.removeAttribute('aria-invalid'));
        if (previewPanel) previewPanel.style.display = 'none';

        // Jika terdapat kesalahan validasi
        if (Object.keys(errors).length > 0) {
            for (const [field, message] of Object.entries(errors)) {
                const errorElement = document.querySelector(`#error-${field}`);
                if (errorElement) {
                    errorElement.textContent = message;
                }
                if (formAlat.elements[field]) {
                    formAlat.elements[field].setAttribute('aria-invalid', 'true');
                }
            }

            // Aksesibilitas: Otomatis memfokuskan kursor ke field error pertama
            const firstField = Object.keys(errors)[0];
            if (formAlat.elements[firstField]) {
                formAlat.elements[firstField].focus();
            }

            if (statusForm) {
                statusForm.textContent = 'Periksa kembali data yang belum valid.';
                statusForm.className = 'form-status error-status';
            }
            return;
        }

        // Jika seluruh data valid: Tampilkan feedback sukses dan preview data
        if (statusForm) {
            statusForm.textContent = 'Data valid dan siap dikirim.';
            statusForm.className = 'form-status success-status';
        }

        if (previewPanel && previewContent) {
            previewContent.replaceChildren();

            const pNama = document.createElement('p');
            pNama.innerHTML = `<strong>Nama Alat:</strong> ${data.get('nama').trim()}`;

            const pKategori = document.createElement('p');
            pKategori.innerHTML = `<strong>Kategori:</strong> ${data.get('kategori')}`;

            const pJumlah = document.createElement('p');
            pJumlah.innerHTML = `<strong>Jumlah Unit:</strong> ${data.get('jumlah')}`;

            const pKondisi = document.createElement('p');
            pKondisi.innerHTML = `<strong>Kondisi:</strong> ${data.get('kondisi')}`;

            const pTanggal = document.createElement('p');
            pTanggal.innerHTML = `<strong>Tanggal Perolehan:</strong> ${data.get('tanggal')}`;

            previewContent.append(pNama, pKategori, pJumlah, pKondisi, pTanggal);
            previewPanel.style.display = 'block';
        }
    });
}