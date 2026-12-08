import React from "react";
import { Link } from "gatsby";
import Layout from "../components/layout";
import SEO from "../components/seo";

const RESUME_SECTIONS = [
  {
    id: "konstitusi",
    title: "1. Konstitusi: Aturan Main Utama Bernegara",
    points: [
      "Istilah konstitusi berasal dari bahasa Prancis constituer (membentuk) sebagai hukum dasar tertinggi untuk mengatur negara dan membatasi kekuasaan agar tidak sewenang-wenang ('power tends to corrupt, and absolute power corrupts absolutely').",
      "Ada konstitusi tertulis (seperti UUD NRI 1945) dan tidak tertulis (seperti konvensi dan dokumen di Inggris); UUD 1945 telah mengalami 4 kali amendemen (1999–2002) dengan bagian yang berlaku saat ini adalah Pembukaan dan Batang Tubuh (pasal-pasal, termasuk hak asasi pada Pasal 28A–28J)."
    ]
  },
  {
    id: "nilai-norma-kedaulatan",
    title: "2. Nilai vs. Norma, Negara Hukum & Teori Kedaulatan",
    points: [
      "Nilai bersifat abstrak dan menjadi acuan dasar (seperti nilai-nilai Pancasila dan Pembukaan UUD), sedangkan norma merupakan aturan konkret berupa perintah atau larangan dalam pasal-pasal.",
      "Pasal 1 ayat (3) UUD 1945 menetapkan Indonesia sebagai negara hukum yang memadukan Kedaulatan Rakyat dan Kedaulatan Hukum agar terhindar dari anarki maupun kekuasaan absolut."
    ]
  },
  {
    id: "rule-of-law-hierarki",
    title: "3. Rule of Law vs. Rechtsstaat & Hierarki Peraturan",
    points: [
      "Rule of Law (Anglo-Saxon, A.V. Dicey) menekankan supremasi hukum, persamaan di depan hukum, dan due process of law; Rechtsstaat (Eropa Kontinental) menekankan UU tertulis, perlindungan HAM, pembagian kekuasaan, dan peradilan tata usaha negara; Indonesia memadukannya dengan nilai Pancasila.",
      "Pancasila berkedudukan sebagai sumber dari segala sumber hukum (UU No. 12 Tahun 2011) di atas tata urutan peraturan perundang-undangan (1. UUD NRI 1945, 2. Tap MPR, 3. UU/Perppu, 4. PP, 5. Perpres, 6. Perda Provinsi, 7. Perda Kabupaten/Kota). Uji materi UU diajukan ke MK, sedangkan aturan di bawah UU ke MA."
    ]
  },
  {
    id: "warga-negara-penegakan-hukum",
    title: "4. Warga Negara Konstitusional & Penegakan Hukum",
    points: [
      "Kesadaran berkonstitusi (Prof. Jimly Asshiddiqie) dan persamaan kedudukan di hadapan hukum (Pasal 27 ayat 1) berjalan seiring hak berpendapat secara tertib sesuai UU No. 9 Tahun 1998 dengan pemberitahuan kepada kepolisian.",
      "Penegakan hukum menuntut keseimbangan keadilan, kemanfaatan, dan kepastian hukum (Gustav Radbruch, dengan keadilan diutamakan bila berbenturan), ditopang 5 faktor penegakan hukum (Soerjono Soekanto: hukum, aparat, sarana/fasilitas, kesadaran masyarakat, dan budaya hukum) serta penerapan restorative justice untuk perkara ringan."
    ]
  }
];

const Resume5Page = () => (
  <Layout header="default">
    <SEO
      title="Resume 5"
      description="Konstitusi, Negara Hukum & Penegakan Hukum - Resume 5"
    />
    <section style={{ padding: "80px 0" }}>
      <div className="container">
        <div style={{ marginBottom: "32px" }}>
          <small style={{ opacity: 0.7 }}>
            Module • Resume 5 • Kepemimpinan & Keberlanjutan
          </small>
          <h1 style={{ margin: "8px 0 12px" }}>
            Konstitusi, Negara Hukum & Penegakan Hukum
          </h1>
          <p style={{ lineHeight: 1.7, maxWidth: "740px", margin: 0 }}>
            Juan Matthew Ciputra (NIM: 20266122004) — Program Studi Manajemen.
            Dosen: Dr. Susy Tan, S.H., M.H., M.Th. Ringkasan konsep konstitusi,
            nilai dan norma, kedaulatan, hierarki peraturan, serta penegakan
            hukum di Indonesia.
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
          <Link to="/resume-4">← Kembali ke Resume 4</Link>
          <Link
            to="/"
            style={{
              padding: "10px 18px",
              backgroundColor: "#333",
              color: "#fff",
              borderRadius: "6px",
              textDecoration: "none"
            }}
          >
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    </section>
  </Layout>
);

export default Resume5Page;