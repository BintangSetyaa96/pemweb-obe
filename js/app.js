// js/app.js
import { formatUserData, simpanDemoPostData } from './utils.js';

// =========================================================================
// FITUR 1: FITUR LOKAL (INVENTARIS DATA LOKAL FRONTEND MODUL 5 & 6)
// =========================================================================
const komponenLacuba = [
    { id: 1, nama: 'LED Underwater', kategori: 'Pencahayaan', jumlah: 1, kondisi: 'Baik', lokasi: 'Pesisir Amal' },
    { id: 2, nama: 'ESP32', kategori: 'Mikrokontroler', jumlah: 1, kondisi: 'Baik', lokasi: 'Pesisir Amal' },
    { id: 3, nama: 'RTC DS3231', kategori: 'Timer/Modul', jumlah: 1, kondisi: 'Baik', lokasi: 'Pesisir Amal' },
    { id: 4, nama: 'Baterai 18650', kategori: 'Power Supply', jumlah: 4, kondisi: 'Perlu Cek', lokasi: 'Pesisir Amal' },
    { id: 5, nama: 'Relay', kategori: 'Mikrokontroler', jumlah: 1, kondisi: 'Baik', lokasi: 'Pesisir Amal' }
];

const daftarLokal = document.querySelector('#daftar-alat');
const tombolFilterLokal = document.querySelectorAll('#inventaris-lokal [data-filter]');
const localSearchInput = document.querySelector('#local-search');
const limitLokalSelect = document.querySelector('#limit-lokal');

const panelDetail = document.querySelector('#panel-detail');
const detailNama = document.querySelector('#detail-nama');
const detailRingkasan = document.querySelector('#detail-ringkasan');
const btnTutupDetail = document.querySelector('#btn-tutup-detail');

let filterAktifLokal = 'Semua';
let kataKunciLokal = '';
let limitLokalAktif = Number(localStorage.getItem('limit_lokal') ?? '5');

if (limitLokalSelect) limitLokalSelect.value = String(limitLokalAktif);

// TAG [MODUL 13 - LANGKAH 3]: SAFE DOM UPDATE (MITIGASI XSS DENGAN TEXTCONTENT)
function renderLocalItems(items) {
    if (!daftarLokal) return;
    daftarLokal.replaceChildren();

    if (items.length === 0) {
        const pesanKosong = document.createElement('p');
        pesanKosong.textContent = 'Alat lokal tidak ditemukan.';
        pesanKosong.style.color = 'var(--text-muted)';
        daftarLokal.append(pesanKosong);
        return;
    }

    const itemsTerbatas = items.slice(0, limitLokalAktif);

    for (const item of itemsTerbatas) {
        const article = document.createElement('article');
        article.className = 'card';

        // Menggunakan textContent (bukan innerHTML) agar tag HTML/script tidak dieksekusi
        const title = document.createElement('h3');
        title.textContent = item.nama;

        const info = document.createElement('p');
        info.textContent = `${item.kategori} - ${item.jumlah} unit - ${item.kondisi} (${item.lokasi})`;

        const btnDetail = document.createElement('button');
        btnDetail.type = 'button';
        btnDetail.className = 'btn-filter';
        btnDetail.style.marginTop = '0.5rem';
        btnDetail.textContent = 'Detail';
        btnDetail.dataset.detail = item.id;

        article.append(title, info, btnDetail);
        daftarLokal.append(article);
    }
}

function updateLocalDisplay() {
    let hasil = komponenLacuba;
    if (filterAktifLokal !== 'Semua') {
        hasil = hasil.filter(item => item.kondisi === filterAktifLokal);
    }
    if (kataKunciLokal.trim() !== '') {
        hasil = hasil.filter(item => item.nama.toLowerCase().includes(kataKunciLokal.toLowerCase()));
    }
    renderLocalItems(hasil);
}

if (localSearchInput) {
    localSearchInput.addEventListener('input', (e) => {
        kataKunciLokal = e.target.value;
        updateLocalDisplay();
    });
}

tombolFilterLokal.forEach(button => {
    button.addEventListener('click', () => {
        filterAktifLokal = button.dataset.filter;
        updateLocalDisplay();
    });
});

if (daftarLokal) {
    daftarLokal.addEventListener('click', (e) => {
        const button = e.target.closest('[data-detail]');
        if (!button) return;

        const id = Number(button.dataset.detail);
        const item = komponenLacuba.find(x => x.id === id);

        if (item && panelDetail) {
            // TAG [MODUL 13 - LANGKAH 3]: Output panel detail menggunakan textContent
            detailNama.textContent = item.nama;
            detailRingkasan.textContent = `Alat [${item.nama}] masuk kategori ${item.kategori}, berjumlah ${item.jumlah} unit, kondisi saat ini "${item.kondisi}", berada di lokasi ${item.lokasi}.`;
            panelDetail.style.display = 'block';
        }
    });
}

if (btnTutupDetail) {
    btnTutupDetail.addEventListener('click', () => {
        panelDetail.style.display = 'none';
    });
}

if (limitLokalSelect) {
    limitLokalSelect.addEventListener('change', () => {
        limitLokalAktif = Number(limitLokalSelect.value);
        localStorage.setItem('limit_lokal', limitLokalSelect.value);
        updateLocalDisplay();
    });
}

updateLocalDisplay();


// =========================================================================
// TAG [MODUL 11, 12 & 13]: INTEGRASI FULL-STACK CRUD REST API & SECURE CODING
// =========================================================================
const PHP_BACKEND_URL = 'http://localhost/pemweb-obe/api/alats.php';
const ME_ENDPOINT_URL = 'http://localhost/pemweb-obe/api/me.php';

let currentEndpoint = PHP_BACKEND_URL;
let currentPage = 1;
const limitPerPage = 5;
let isEditMode = false;

// TAG [MODUL 13 - LANGKAH 5]: Helper mengambil CSRF Token aktif dari sesi server
async function fetchCsrfToken() {
    try {
        const res = await fetch(ME_ENDPOINT_URL, { credentials: 'include' });
        const json = await res.json();
        return json.csrf_token || '';
    } catch {
        return '';
    }
}

// DOM Selectors API CRUD
const output = document.querySelector('#api-output');
const message = document.querySelector('#api-message');
const btnRetry = document.querySelector('#btn-retry');
const btnSimulasiError = document.querySelector('#btn-simulasi-error');
const searchInput = document.querySelector('#search');
const filterKategoriApi = document.querySelector('#filter-kategori-api');
const btnResetApi = document.querySelector('#btn-reset-api');
const btnPrev = document.querySelector('#btn-prev');
const btnNext = document.querySelector('#btn-next');
const pageInfo = document.querySelector('#page-info');

// Form Selectors
const formAlat = document.querySelector('#form-alat');
const inputAlatId = document.querySelector('#alat-id');
const inputNama = document.querySelector('#nama');
const inputKategori = document.querySelector('#kategori');
const inputJumlah = document.querySelector('#jumlah');
const inputKondisi = document.querySelector('#kondisi');
const inputLokasi = document.querySelector('#lokasi');
const formCrudTitle = document.querySelector('#form-crud-title');
const btnSubmitCrud = document.querySelector('#btn-submit-crud');
const btnCancelEdit = document.querySelector('#btn-cancel-edit');
const formStatus = document.querySelector('#form-status');

/**
 * TAG [MODUL 11 - LANGKAH 1 & LATIHAN 1]: Load Data dari REST API (GET Collection + Search/Pagination)
 */
async function loadUsers() {
    message.textContent = 'Memuat data dari REST API PHP 8.4 Backend...';
    message.className = 'api-message loading-state';
    if (btnRetry) btnRetry.style.display = 'none';

    const q = searchInput ? searchInput.value.trim() : '';
    const kategori = filterKategoriApi ? filterKategoriApi.value : '';

    const url = new URL(currentEndpoint);
    url.searchParams.append('page', String(currentPage));
    url.searchParams.append('limit', String(limitPerPage));
    if (q) url.searchParams.append('q', q);
    if (kategori) url.searchParams.append('kategori', kategori);

    try {
        const response = await fetch(url, { credentials: 'include' });
        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error?.message || `HTTP ${response.status} - Gagal memuat data dari server.`);
        }

        renderUsersToDOM(result.data || []);
        renderPagination(result.pagination);

        message.textContent = `Berhasil memuat ${result.count ?? result.data?.length ?? 0} data alat dari Backend.`;
        message.className = 'api-message success-state';

    } catch (error) {
        console.error('[API Fetch Error]:', error);
        if (output) output.replaceChildren();
        message.textContent = error.message || 'Data gagal dimuat. Pastikan Laragon 5 & Apache berjalan.';
        message.className = 'api-message error-state';
        if (btnRetry) btnRetry.style.display = 'inline-block';
    }
}

/**
 * TAG [MODUL 13 - LANGKAH 3]: Render Kartu Data API Aman dari XSS (Menggunakan textContent)
 */
function renderUsersToDOM(usersList) {
    if (!output) return;
    output.replaceChildren();

    if (usersList.length === 0) {
        const pEmpty = document.createElement('p');
        pEmpty.textContent = 'Tidak ada data alat yang sesuai.';
        pEmpty.className = 'empty-msg';
        output.append(pEmpty);
        return;
    }

    usersList.forEach(item => {
        const card = document.createElement('article');
        card.className = 'card';

        // TAG [MODUL 13 - LANGKAH 3]: Data dari API/Database di-escape otomatis via textContent (Hindari innerHTML)
        const h3 = document.createElement('h3');
        h3.textContent = `#${item.id} - ${item.nama}`;

        const p1 = document.createElement('p');
        p1.textContent = `Kategori: ${item.kategori} | Jumlah: ${item.jumlah} unit`;

        const p2 = document.createElement('p');
        p2.textContent = `Kondisi: ${item.kondisi} | Lokasi: ${item.lokasi}`;

        const actionDiv = document.createElement('div');
        actionDiv.style.marginTop = '0.75rem';
        actionDiv.style.display = 'flex';
        actionDiv.style.gap = '0.5rem';

        const btnEdit = document.createElement('button');
        btnEdit.className = 'btn-filter';
        btnEdit.textContent = 'Edit';
        btnEdit.addEventListener('click', () => editAlat(item.id));

        const btnDelete = document.createElement('button');
        btnDelete.className = 'btn-filter btn-danger';
        btnDelete.textContent = 'Hapus';
        btnDelete.addEventListener('click', () => hapusAlat(item.id));

        actionDiv.append(btnEdit, btnDelete);
        card.append(h3, p1, p2, actionDiv);
        output.append(card);
    });
}

function renderPagination(meta) {
    if (!meta || !pageInfo) return;
    pageInfo.textContent = `Halaman ${meta.current_page} dari ${meta.total_pages || 1} (Total: ${meta.total_items} data)`;
    if (btnPrev) btnPrev.disabled = meta.current_page <= 1;
    if (btnNext) btnNext.disabled = meta.current_page >= meta.total_pages;
}

/**
 * TAG [MODUL 11 & 13 - LANGKAH 5]: Form Submit (POST/PUT) disertai X-CSRF-Token
 */
if (formAlat) {
    formAlat.addEventListener('submit', async (e) => {
        e.preventDefault();
        clearFormErrors();

        const id = inputAlatId.value;
        const payload = {
            nama: inputNama.value.trim(),
            kategori: inputKategori.value,
            jumlah: parseInt(inputJumlah.value, 10),
            kondisi: inputKondisi.value,
            lokasi: inputLokasi.value.trim()
        };

        const method = isEditMode ? 'PUT' : 'POST';
        const endpoint = isEditMode ? `${PHP_BACKEND_URL}?id=${id}` : PHP_BACKEND_URL;
        const csrfToken = await fetchCsrfToken();

        try {
            const response = await fetch(endpoint, {
                method: method,
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'X-CSRF-Token': csrfToken // TAG [MODUL 13 - LANGKAH 5]
                },
                body: JSON.stringify(payload)
            });

            const result = await response.json();

            if (response.status === 422) {
                showFieldErrors(result.error.fields);
                showFormStatus(result.error.message, 'danger');
                return;
            }

            if (!response.ok) {
                throw new Error(result.error?.message || 'Gagal menyimpan data.');
            }

            showFormStatus(result.message, 'success');
            resetForm();
            loadUsers();
        } catch (err) {
            showFormStatus(err.message, 'danger');
        }
    });
}

/**
 * TAG [MODUL 11 - LANGKAH 1 & 3]: Function Edit Alat (GET single by ID & prepopulate form)
 */
async function editAlat(id) {
    try {
        const response = await fetch(`${PHP_BACKEND_URL}?id=${id}`, { credentials: 'include' });
        const result = await response.json();

        if (!response.ok) throw new Error(result.error?.message || 'Data tidak ditemukan');

        const data = result.data;
        inputAlatId.value = data.id;
        inputNama.value = data.nama;
        inputKategori.value = data.kategori;
        inputJumlah.value = data.jumlah;
        inputKondisi.value = data.kondisi;
        inputLokasi.value = data.lokasi;

        isEditMode = true;
        if (formCrudTitle) formCrudTitle.textContent = `Form Edit Alat (ID #${data.id})`;
        if (btnSubmitCrud) btnSubmitCrud.textContent = 'Perbarui Data (PUT)';
        if (btnCancelEdit) btnCancelEdit.style.display = 'inline-block';
        
        document.querySelector('#form-alat-section').scrollIntoView({ behavior: 'smooth' });
    } catch (err) {
        alert(err.message);
    }
}

/**
 * TAG [MODUL 11 & 13 - LANGKAH 5]: Function Hapus Alat (DELETE) disertai X-CSRF-Token
 */
async function hapusAlat(id) {
    if (!confirm(`Apakah Anda yakin ingin menghapus data alat ID #${id}?`)) {
        return;
    }

    const csrfToken = await fetchCsrfToken();

    try {
        const response = await fetch(`${PHP_BACKEND_URL}?id=${encodeURIComponent(id)}`, {
            method: 'DELETE',
            credentials: 'include',
            headers: {
                'Accept': 'application/json',
                'X-CSRF-Token': csrfToken // TAG [MODUL 13 - LANGKAH 5]
            }
        });

        // 204 No Content untuk DELETE Sukses
        if (response.status === 204) {
            alert(`Data alat ID #${id} berhasil dihapus.`);
            loadUsers();
            return;
        }

        const payload = await response.json().catch(() => ({}));
        throw new Error(payload.error?.message || `HTTP ${response.status}`);
    } catch (err) {
        alert(`Gagal menghapus data: ${err.message}`);
    }
}

function resetForm() {
    isEditMode = false;
    if (formAlat) formAlat.reset();
    inputAlatId.value = '';
    if (formCrudTitle) formCrudTitle.textContent = 'Form Input Data Alat (Tambah Baru)';
    if (btnSubmitCrud) btnSubmitCrud.textContent = 'Simpan Data Baru';
    if (btnCancelEdit) btnCancelEdit.style.display = 'none';
    clearFormErrors();
}

if (btnCancelEdit) btnCancelEdit.addEventListener('click', resetForm);

function showFieldErrors(fields) {
    if (!fields) return;
    for (const [key, msg] of Object.entries(fields)) {
        const el = document.querySelector(`#error-${key}`);
        if (el) el.textContent = msg;
    }
}

function clearFormErrors() {
    document.querySelectorAll('.error').forEach(el => el.textContent = '');
    if (formStatus) formStatus.textContent = '';
}

function showFormStatus(msg, type = 'success') {
    if (!formStatus) return;
    formStatus.textContent = msg;
    formStatus.style.color = type === 'success' ? 'var(--success, green)' : 'var(--danger, red)';
}

// Event Listeners Toolbar & Pagination
if (btnRetry) btnRetry.addEventListener('click', () => { currentEndpoint = PHP_BACKEND_URL; loadUsers(); });
if (btnSimulasiError) btnSimulasiError.addEventListener('click', () => { currentEndpoint = 'http://localhost/pemweb-obe/api/route-404'; loadUsers(); });
if (searchInput) searchInput.addEventListener('input', () => { currentPage = 1; loadUsers(); });
if (filterKategoriApi) filterKategoriApi.addEventListener('change', () => { currentPage = 1; loadUsers(); });
if (btnResetApi) btnResetApi.addEventListener('click', () => {
    if (searchInput) searchInput.value = '';
    if (filterKategoriApi) filterKategoriApi.value = '';
    currentPage = 1;
    loadUsers();
});
if (btnPrev) btnPrev.addEventListener('click', () => { if (currentPage > 1) { currentPage--; loadUsers(); } });
if (btnNext) btnNext.addEventListener('click', () => { currentPage++; loadUsers(); });

// Initial Load REST API
loadUsers();

// Switcher Tema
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