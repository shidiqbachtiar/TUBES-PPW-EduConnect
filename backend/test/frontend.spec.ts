import { formatDate, matchesSearch, submissionStatus } from "../../src/services/format";

describe("logika tampilan React", () => {
  it("memformat tanggal tanpa pergeseran zona waktu", () => {
    expect(formatDate("2026-12-13T00:00:00.000Z")).toBe("13 Desember 2026");
    expect(formatDate(null)).toBe("—");
  });

  it("memperlakukan nol sebagai nilai yang telah disimpan", () => {
    expect(submissionStatus({ grade: 0 })).toBe("Dinilai");
    expect(submissionStatus({ grade: null })).toBe("Dikumpulkan");
    expect(submissionStatus(undefined)).toBe("Belum dikumpulkan");
  });

  it("mencari nama tanpa terpengaruh spasi dan kapitalisasi", () => {
    expect(matchesSearch("Alya Putri", " ALYA ")).toBe(true);
    expect(matchesSearch("Alya Putri", "Dedi")).toBe(false);
  });
});
