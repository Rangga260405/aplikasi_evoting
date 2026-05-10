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
        // Alur: Tambah -> Vote -> Vote Lagi (Harus Gagal)
        app.tambahPemilih("ID2", "Voter 2");
        app.fungsiVoting("ID2", "Kandidat A");

        // Coba vote kedua kali dengan ID yang sama
        const resDuplikasi = app.fungsiVoting("ID2", "Kandidat A");

        const hasil = app.fungsiHitungHasil();
        expect(resDuplikasi.success).toBe(false);
        expect(hasil["Kandidat A"]).toBe(2);
        console.log("Integration Test E-Voting: PASS");
    });
});