import React from "react";
import { Link } from "gatsby";
import Layout from "../components/layout";
import SEO from "../components/seo";

const RESUME_SECTIONS = [
  {
    id: "rohingya",
    title: "1. Isu Pengungsi Rohingya di Aceh & Malaysia",
    points: [
      "Etnis Rohingya mengalami kondisi stateless karena tidak diakui oleh UU Kewarganegaraan Myanmar 1982 meskipun telah lama tinggal di wilayah Rakhine.",
      "Arus kedatangan pengungsi memicu penolakan hingga pengusiran oleh warga lokal di Aceh (sekitar Desember 2023) serta gelombang penolakan yang meluas di Malaysia (2026) yang diperburuk disinformasi media sosial.",
      "Negara penerima berada pada dilema antara menjaga kedaulatan imigrasi dan kapasitas wilayah dengan kewajiban kemanusiaan (prinsip non-refoulement)."
    ]
  },
  {
    id: "unsur-negara",
    title: "2. Entitas Tanpa Wilayah, Rakyat, atau Kedaulatan",
    points: [
      "Berdasarkan teori Georg Jellinek dan Konvensi Montevideo 1933, unsur mutlak negara meliputi rakyat yang tetap, wilayah tertentu, dan pemerintah yang berdaulat, dengan pengakuan internasional sebagai pelengkap hubungan luar negeri.",
      "Kelompok atau entitas yang tidak memenuhi salah satu unsur tersebut tidak dikategorikan sebagai negara, seperti Government-in-Exile (tanpa kendali fisik wilayah), mikronasi (tanpa pemerintahan berdaulat efektif & pengakuan internasional), serta stateless people."
    ]
  },
  {
    id: "pengakuan-ri",
    title: "3. Pengakuan Kemerdekaan Indonesia",
    points: [
      "Proklamasi 17 Agustus 1945 menegaskan berdirinya bangsa Indonesia, dilanjutkan pada 18 Agustus 1945 oleh PPKI melalui pengesahan UUD 1945, pemilihan Presiden dan Wakil Presiden, serta penetapan wilayah eks Hindia Belanda (prinsip uti possidetis juris).",
      "Mesir menjadi negara pertama yang mengakui kemerdekaan Indonesia secara de facto dan de jure pada 1946 diikuti negara-negara Arab lainnya, sementara pengakuan penuh dari Belanda tercapai melalui KMB akhir 1949."
    ]
  },
  {
    id: "sejarah-kewarganegaraan",
    title: "4. Pembelajaran dari Sejarah Kewarganegaraan RI",
    points: [
      "PP No. 10 Tahun 1959 tentang larangan berdagang eceran bagi WNA menyebabkan sekitar 100–300 ribu etnis Tionghoa dipulangkan ke Tiongkok.",
      "Kasus WNI Maluku di Belanda (1951) menunjukkan ribuan mantan anggota KNIL kehilangan status WNI dan menjadi stateless di Belanda selama puluhan tahun."
    ]
  }
];

const Resume1Page = () => (
  <Layout header="default">
    <SEO title="Resume 1" description="Ringkasan Tugas Pendidikan Kewarganegaraan - Resume 1" />
    <section style={{ padding: "80px 0" }}>
      <div className="container">
        <div style={{ marginBottom: "32px" }}>
          <small style={{ opacity: 0.7 }}>Module • Resume 1 • Pendidikan Kewarganegaraan</small>
          <h1 style={{ margin: "8px 0 12px" }}>
            Ringkasan Tugas Pendidikan Kewarganegaraan
          </h1>
          <p style={{ lineHeight: 1.7, maxWidth: "740px", margin: 0 }}>
            Juan Matthew Ciputra (NIM: 20266122004) — Program Studi Manajemen.
            Ringkasan isu kewarganegaraan global, unsur negara, pengakuan
            kemerdekaan Indonesia, serta pelajaran sejarah kewarganegaraan RI.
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
          <Link to="/">← Kembali ke Beranda</Link>
          <Link
            to="/resume-2"
            style={{
              padding: "10px 18px",
              backgroundColor: "#333",
              color: "#fff",
              borderRadius: "6px",
              textDecoration: "none"
            }}
          >
            Lanjut ke Resume 2 →
          </Link>
        </div>
      </div>
    </section>
  </Layout>
);

export default Resume1Page;