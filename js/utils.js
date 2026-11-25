// js/utils.js

export function formatUserData(user) {
    return `${user.nama || user.name} (${user.kategori || 'Perangkat'})`;
}

/**
 * TAG [MODUL 09 - LANGKAH 4 & LATIHAN 2]: Fungsi POST ke Backend PHP 8.4 dengan Content-Type & Payload Valid
 */
export async function simpanDemoPostData() {
    const payloadBaru = {
        nama: "Transduser Sonar Akustik X1 Pesisir Juata",
        jumlah: 12
    };

    const response = await fetch('http://localhost/pemweb-obe/api/alats.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json', // Memberitahu server payload berformat JSON
            'Accept': 'application/json'
        },
        body: JSON.stringify(payloadBaru)
    });

    const dataHasilPost = await response.json();
    return dataHasilPost;
}