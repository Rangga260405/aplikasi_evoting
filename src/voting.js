class SistemVoting {
    constructor() {
        this.kandidat = {}; // {nama: jumlahSuara}
        this.pemilih = {};  // {id: {nama: string, sudahMemilih: bool}}
    }

    tambahKandidat(nama) {
        if (!nama || this.kandidat[nama] !== undefined) return false;
        this.kandidat[nama] = 0;
        return true;
    }

    tambahPemilih(id, nama) {
        if (!id || this.pemilih[id]) return false;
        this.pemilih[id] = { nama, sudahMemilih: false };
        return true;
    }

    // Fungsi Utama 1: Voting
    fungsiVoting(idPemilih, namaKandidat) {
        const p = this.pemilih[idPemilih];
        if (!p) return { success: false, msg: "ID Pemilih tidak terdaftar!" };
        if (p.sudahMemilih) return { success: false, msg: "Pemilih ini sudah menggunakan hak suara!" };
        if (this.kandidat[namaKandidat] === undefined) return { success: false, msg: "Kandidat tidak ditemukan!" };

        this.kandidat[namaKandidat]++;
        p.sudahMemilih = true;
        return { success: true, msg: "Voting berhasil tercatat!" };
    }

    // Fungsi Utama 2: Hitung Hasil
    fungsiHitungHasil() {
        return this.kandidat;
    }
}

// Export untuk Jest (Node.js)
if (typeof module !== 'undefined') {
    module.exports = SistemVoting;
}