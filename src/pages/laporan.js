import React from "react";
import { Link } from "gatsby";
import Layout from "../components/layout";
import SEO from "../components/seo";

const REPORT_PDF_URL = "/data/laporan_akhir_pkn.pdf";

const LaporanPage = () => {
  return (
    <Layout header="default">
      <SEO
        title="Laporan Akhir"
        description="Laporan akhir evaluasi pelaksanaan Program Makan Bergizi Gratis (MBG) dalam perspektif Pendidikan Kewarganegaraan"
      />
      <section style={{ padding: "80px 0" }}>
        <div className="container">
          <div style={{ marginBottom: "24px" }}>
            <Link to="/project">← Kembali ke Projects</Link>
          </div>

          <small style={{ display: "block", marginBottom: "8px", opacity: 0.7 }}>
            Laporan
          </small>
          <h1 style={{ marginBottom: "16px" }}>Laporan Akhir</h1>
          <p style={{ marginBottom: "24px", lineHeight: 1.7 }}>
            Dokumentasi lengkap hasil observasi, wawancara, dan analisis evaluasi
            pelaksanaan Program Makan Bergizi Gratis (MBG) dalam perspektif
            Pendidikan Kewarganegaraan.
          </p>

          <div
            style={{
              display: "flex",
              gap: "12px",
              flexWrap: "wrap",
              marginBottom: "28px"
            }}
          >
            <a
              href={REPORT_PDF_URL}
              download="Laporan-Akhir-MBG.pdf"
              style={{
                display: "inline-block",
                padding: "10px 18px",
                backgroundColor: "#222",
                color: "#fff",
                borderRadius: "6px",
                textDecoration: "none",
                fontWeight: 600
              }}
            >
              ↓ Unduh Laporan (PDF)
            </a>

            <a
              href={REPORT_PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-block",
                padding: "10px 18px",
                border: "1px solid #222",
                color: "#222",
                borderRadius: "6px",
                textDecoration: "none",
                fontWeight: 600
              }}
            >
              Buka di Tab Baru ↗
            </a>
          </div>

          <div
            style={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "20px",
              backgroundColor: "#fff",
              marginBottom: "28px"
            }}
          >
            <h2 style={{ fontSize: "1.25rem", marginBottom: "14px" }}>
              Preview Dokumen Laporan
            </h2>

            <div
              style={{
                width: "100%",
                height: "680px",
                border: "1px solid #e5e5e5",
                borderRadius: "6px",
                overflow: "hidden",
                backgroundColor: "#f7f7f7"
              }}
            >
              <iframe
                src={REPORT_PDF_URL}
                title="Preview Laporan Akhir MBG"
                style={{
                  width: "100%",
                  height: "100%",
                  border: "none"
                }}
              />
            </div>

            <p
              style={{
                marginTop: "12px",
                marginBottom: 0,
                fontSize: "0.9rem",
                opacity: 0.8
              }}
            >
              Jika preview PDF tidak muncul di browser Anda, gunakan tombol{" "}
              <strong>Unduh Laporan (PDF)</strong> atau{" "}
              <strong>Buka di Tab Baru</strong> di atas.
            </p>
          </div>

          <div
            style={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "24px",
              backgroundColor: "#fff",
              marginBottom: "28px"
            }}
          >
            <h2 style={{ fontSize: "1.25rem", marginBottom: "12px" }}>
              Ringkasan Pembahasan
            </h2>
            <p style={{ lineHeight: 1.7, marginBottom: "14px" }}>
              Program Makan Bergizi Gratis (MBG) dikaji melalui observasi,
              wawancara murid dan orang tua, serta tinjauan nilai hak warga
              negara atas pemenuhan kebutuhan dasar dan kesejahteraan sosial.
            </p>
            <ul style={{ paddingLeft: "20px", lineHeight: 1.7, marginBottom: 0 }}>
              <li style={{ marginBottom: "8px" }}>
                <strong>Perspektif Kewarganegaraan:</strong> Pemenuhan hak atas
                kesehatan dan gizi peserta didik sebagai bagian dari tanggung
                jawab kesejahteraan sosial.
              </li>
              <li style={{ marginBottom: "8px" }}>
                <strong>Temuan Wawancara &amp; Observasi:</strong> Tanggapan
                murid dan orang tua mengenai kualitas menu, ketepatan waktu
                distribusi, serta dampak terhadap kesiapan belajar.
              </li>
              <li>
                <strong>Evaluasi &amp; Rekomendasi:</strong> Penguatan variasi
                menu, konsistensi standar kebersihan/gizi, dan keterlibatan
                sekolah serta orang tua dalam pengawasan.
              </li>
            </ul>
          </div>

          <Link to="/resume-1">← Ke Resume 1</Link>
        </div>
      </section>
    </Layout>
  );
};

export default LaporanPage;