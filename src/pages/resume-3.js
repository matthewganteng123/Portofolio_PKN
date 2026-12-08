import React from "react";
import { Link } from "gatsby";
import Layout from "../components/layout";
import SEO from "../components/seo";

const RESUME_SECTIONS = [
  {
    id: "kerangka-teori",
    title: "1. Pengantar & Kerangka Teori Dasar",
    points: [
      "Burns (1978) membedakan kepemimpinan transaksional (pertukaran kepentingan pemimpin-pengikut) dengan transforming leadership (mengangkat moralitas dan motivasi pengikut ke tingkat lebih tinggi).",
      "Bass (1985) mengembangkan model terukur melalui Full Range Leadership Model dan instrumen Multifactor Leadership Questionnaire (MLQ)."
    ]
  },
  {
    id: "transaksional",
    title: "2. Kepemimpinan Transaksional (Transactional Leadership)",
    points: [
      "Berfokus pada hubungan kontraktual, aturan, prosedur, stabilitas operasional, dan orientasi target jangka pendek dengan motivasi ekstrinsik.",
      "Dimensi utama: Contingent Reward (imbalan bersyarat atas target), Management by Exception Aktif (memantau dan menindak penyimpangan sejak dini), serta Management by Exception Pasif (menunggu masalah muncul sebelum bertindak)."
    ]
  },
  {
    id: "transformasional",
    title: "3. Kepemimpinan Transformasional (Transformational Leadership)",
    points: [
      "Mengubah nilai, keyakinan, dan aspirasi pengikut agar termotivasi secara intrinsik untuk tujuan jangka panjang yang melampaui kepentingan pribadi.",
      "Empat dimensi utama ('4 I's' oleh Bass & Avolio): Idealized Influence (panutan/role model), Inspirational Motivation (visi yang jelas dan menggugah), Intellectual Stimulation (kreativitas, inovasi, dan cara berpikir baru), serta Individualized Consideration (perhatian personal terhadap potensi individu)."
    ]
  },
  {
    id: "contoh-praktik",
    title: "4. Contoh Praktik dalam Kehidupan Nyata",
    points: [
      "Transaksional — Basuki Tjahaja Purnama (Ahok) di DKI Jakarta (2014–2017): menerapkan reward and punishment tegas bagi ASN serta Management by Exception Aktif dan transparansi pengawasan.",
      "Transformasional — Steve Jobs (inovasi produk & cara berinteraksi dengan teknologi), Ir. Soekarno (karisma dan nation-building), serta B.J. Habibie (visi teknokratik dan industri dirgantara/IPTN saat transisi krisis)."
    ]
  },
  {
    id: "perbandingan-kesimpulan",
    title: "5. Perbandingan & Catatan Penting",
    points: [
      "Transaksional cocok untuk stabilitas operasional dan target terukur (motivasi ekstrinsik, perubahan inkremental); transformasional cocok untuk perubahan radikal, inovasi, dan krisis (motivasi intrinsik, jangka panjang).",
      "Laissez-Faire berada di spektrum terendah sebagai ketiadaan kepemimpinan aktif, sedangkan gaya transaksional dan transformasional saling melengkapi sesuai kebutuhan situasi."
    ]
  }
];

const Resume3Page = () => (
  <Layout header="default">
    <SEO
      title="Resume 3"
      description="Kepemimpinan Transaksional vs Transformasional - Resume 3"
    />
    <section style={{ padding: "80px 0" }}>
      <div className="container">
        <div style={{ marginBottom: "32px" }}>
          <small style={{ opacity: 0.7 }}>
            Module • Resume 3 • Kepemimpinan & Keberlanjutan
          </small>
          <h1 style={{ margin: "8px 0 12px" }}>
            Kepemimpinan Transaksional vs Transformasional
          </h1>
          <p style={{ lineHeight: 1.7, maxWidth: "740px", margin: 0 }}>
            Juan Matthew Ciputra (NIM: 20266122004) — Program Studi Manajemen.
            Pertemuan 3 (Universitas Matana, Dosen: Dr. Susy Tan, S.H., M.H.,
            M.Th.). Ringkasan teori dasar, dimensi, studi kasus, dan
            perbandingan kedua gaya kepemimpinan.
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
          <Link to="/resume-2">← Kembali ke Resume 2</Link>

          <Link
            to="/resume-4"
            style={{
              padding: "10px 18px",
              backgroundColor: "#333",
              color: "#fff",
              borderRadius: "6px",
              textDecoration: "none"
            }}
          >
            Lanjut ke Resume 4 →
          </Link>
        </div>
      </div>
    </section>
  </Layout>
);

export default Resume3Page;