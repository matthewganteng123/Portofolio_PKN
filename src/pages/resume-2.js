import React from "react";
import { Link } from "gatsby";
import Layout from "../components/layout";
import SEO from "../components/seo";

const RESUME_SECTIONS = [
  {
    id: "konteks-isu",
    title: "Pengantar & Relevansi Isu",
    points: [
      "Keraguan terhadap masa depan NKRI muncul seiring tantangan korupsi, ketimpangan ekonomi, ketidakadilan penegakan hukum, dan isu disintegrasi bangsa.",
      "Dari sudut pandang akademis dan perspektif mahasiswa, NKRI tetap memiliki fondasi kuat untuk diperjuangkan."
    ]
  },
  {
    id: "alasan-dipertahankan",
    title: "1. Alasan Mengapa NKRI Masih Sangat Layak Dipertahankan",
    points: [
      "Modal Sosial & Kebinekaan: Ratusan suku, budaya, dan bahasa dapat bersatu tanpa perang saudara berkepanjangan, didukung gotong royong serta toleransi di tingkat akar rumput (grassroots).",
      "Potensi Demografi & Kesadaran Kritis Generasi Muda: Bonus demografi dan luasnya akses informasi memperkuat peran generasi muda mengawal kebijakan publik, menuntut transparansi, serta menyuarakan keadilan.",
      "Risiko Keretakan yang Mahal: Jika NKRI terpecah atau runtuh, dampak konflik horizontal, instabilitas kawasan, dan kemunduran ekonomi akan paling membebani masyarakat kecil."
    ]
  },
  {
    id: "syarat-masa-depan",
    title: "2. Catatan Kritis & Syarat Mutlak Masa Depan NKRI",
    points: [
      "Penegakan Hukum yang Adil: Hukum harus berlaku objektif dan tidak pandang bulu ('tidak tumpul ke atas dan tajam ke bawah').",
      "Pemerataan Pembangunan & Ekonomi: Pembangunan perlu merata dari Sabang sampai Merauke, tidak hanya terpusat di Pulau Jawa.",
      "Menjaga Ruang Demokrasi: Negara harus menjamin kebebasan berpendapat serta perlindungan hak asasi seluruh warga negara."
    ]
  },
  {
    id: "kesimpulan",
    title: "Kesimpulan Akhir",
    points: [
      "NKRI memiliki prospek yang layak dipertahankan apabila tidak berhenti pada slogan semata, melainkan diwujudkan lewat reformasi institusi, keadilan sosial, dan kehadiran negara yang melindungi segenap bangsa Indonesia."
    ]
  }
];

const Resume2Page = () => (
  <Layout header="default">
    <SEO
      title="Resume 2"
      description="Ringkasan Tugas PPKN - Masa Depan NKRI (Resume 2)"
    />
    <section style={{ padding: "80px 0" }}>
      <div className="container">
        <div style={{ marginBottom: "32px" }}>
          <small style={{ opacity: 0.7 }}>
            Module • Resume 2 • Pendidikan Kewarganegaraan
          </small>
          <h1 style={{ margin: "8px 0 12px" }}>
            Apakah NKRI Masih Punya Harapan untuk Dipertahankan bagi Masa Depan?
          </h1>
          <p style={{ lineHeight: 1.7, maxWidth: "740px", margin: 0 }}>
            Juan Matthew Ciputra (NIM: 20266122004) — Program Studi Manajemen.
            Ringkasan analisis kelayakan mempertahankan NKRI, tantangan sistemik,
            serta syarat perbaikan menuju masa depan bangsa.
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          {RESUME_SECTIONS.map(section => (
            <article
              key={section.id}
              id={section.id}
              style={{
                border: "1px solid #ddd",
                borderRadius: "8px",
                padding: "24px",
                backgroundColor: "#fff"
              }}
            >
              <h2 style={{ fontSize: "1.2rem", marginBottom: "12px" }}>
                {section.title}
              </h2>
              <ul style={{ paddingLeft: "20px", lineHeight: 1.8, margin: 0 }}>
                {section.points.map((point, idx) => (
                  <li key={idx}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div
          style={{
            marginTop: "36px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "12px"
          }}
        >
          <Link to="/resume-1">← Kembali ke Resume 1</Link>
          <Link
            to="/resume-3"
            style={{
              padding: "10px 18px",
              backgroundColor: "#333",
              color: "#fff",
              borderRadius: "6px",
              textDecoration: "none"
            }}
          >
            Lanjut ke Resume 3 →
          </Link>
        </div>
      </div>
    </section>
  </Layout>
);

export default Resume2Page;