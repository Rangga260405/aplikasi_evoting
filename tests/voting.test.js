const SistemVoting = require('../src/voting');

describe('E-Voting Automation Test Suite', () => {
    let app;

    beforeEach(() => {
        app = new SistemVoting();
        app.tambahKandidat("Kandidat A");
        app.tambahPemilih("ID1", "Voter 1");
    });

    test('Unit Test Voting: Harus Berhasil', () => {
        const res = app.fungsiVoting("ID1", "Kandidat A");
        expect(res.success).toBe(true);
        console.log("Unit Test Voting: PASS");
    });

    test('Unit Test Hitung Suara: Data Akurat', () => {
        app.fungsiVoting("ID1", "Kandidat A");
        const hasil = app.fungsiHitungHasil();
        expect(hasil["Kandidat A"]).toBe(1);
        console.log("Unit Test Hitung Suara: PASS");
    });

    test('Integration Test: Alur Lengkap & Proteksi Duplikasi', () => {
        // 1. Voter 1 (dari beforeEach) memberikan suara
        app.fungsiVoting("ID1", "Kandidat A"); // Total Suara: 1

        // 2. Voter 2 ditambahkan dan memberikan suara
        app.tambahPemilih("ID2", "Voter 2");
        app.fungsiVoting("ID2", "Kandidat A"); // Total Suara: 2

        // 3. Voter 2 mencoba memberikan suara lagi (DUPLIKASI)
        const resDuplikasi = app.fungsiVoting("ID2", "Kandidat A");

        const hasil = app.fungsiHitungHasil();

        // VALIDASI:
        // - Respon duplikasi harus false (Gagal)
        expect(resDuplikasi.success).toBe(false);
        // - Total suara HARUS TETAP 2, tidak boleh jadi 3 karena duplikasi ditolak
        expect(hasil["Kandidat A"]).toBe(2);

        console.log("Integration Test E-Voting: PASS");
    });
});