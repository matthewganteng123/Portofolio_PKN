import React from "react";
import { Link } from "gatsby";
import Layout from "../components/layout";
import SEO from "../components/seo";

const RESUME_SECTIONS = [
  {
    id: "pengertian-kekuasaan",
    title: "1. Pengertian Kekuasaan (Power)",
    points: [
      "Menurut Max Weber, kekuasaan (Macht) adalah kemungkinan seorang aktor dalam suatu relasi sosial untuk melaksanakan kehendaknya sendiri meskipun mendapat perlawanan dari pihak lain.",
      "Tiga unsur utamanya: bersifat relasional, berupa kemampuan/probabilitas, dan tetap berjalan meski ada resistensi.",
      "Kekuasaan negara memiliki ciri khas berupa monopoli atas penggunaan kekerasan yang sah (legitimate use of force) di wilayahnya."
    ]
  },
  {
    id: "sumber-kekuasaan",
    title: "2. Sumber-Sumber Kekuasaan",
    points: [
      "Koersif (paksaan): kemampuan menjatuhkan sanksi atau hukuman, misalnya penindakan pelanggar lalu lintas.",
      "Legitimasi: kepatuhan karena keabsahan posisi atau jabatan, seperti kebijakan presiden terpilih.",
      "Keahlian: diikuti karena kepakaran tertentu, misalnya rekomendasi epidemiolog saat pandemi.",
      "Imbalan: kepatuhan karena keuntungan atau insentif yang diberikan, seperti insentif pajak.",
      "Rujukan / Karisma: diikuti karena kekaguman atau identifikasi personal terhadap tokoh yang disegani."
    ]
  },
  {
    id: "tipologi-otoritas",
    title: "3. Tipologi Otoritas Max Weber & Studi Kasus Sejarah",
    points: [
      "Tradisional: bersumber dari adat atau garis keturunan, seperti kedudukan Sultan Hamengkubuwono dan Adipati Pakualaman di DIY berdasarkan UU No. 13 Tahun 2012.",
      "Kharismatik: bersumber dari kualitas dan daya tarik personal pemimpin, seperti peran Soekarno pada masa pergerakan dan awal kemerdekaan.",
      "Legal-Rasional: bersumber dari aturan hukum formal dan melekat pada jabatan (bukan individu), seperti kepala daerah hasil Pilkada (UU No. 10 Tahun 2016).",
      "Catatan sejarah: pengambilalihan kekuasaan cepat melalui Enabling Act & Führerprinzip (Hitler, 1933–1934) maupun konsolidasi kekuasaan bertahap (Soeharto, 1967–1998) memperingatkan pentingnya pengawasan agar otoritas tidak menjadi despotik."
    ]
  },
  {
    id: "ketatanegaraan-indonesia",
    title: "4. Kekuasaan Negara & Checks and Balances di Indonesia",
    points: [
      "Berdasarkan UUD 1945 Pasal 1 Ayat (2), kedaulatan berada di tangan rakyat dan dilaksanakan menurut Undang-Undang Dasar melalui pembagian kekuasaan legislatif, eksekutif, dan yudikatif.",
      "Mekanisme checks and balances berfungsi mencegah pemusatan kekuasaan tanpa kontrol, salah satunya terlihat ketika Mahkamah Konstitusi (November 2021) menguji dan memutuskan UU Cipta Kerja inkonstitusional bersyarat."
    ]
  }
];

const Resume4Page = () => (
  <Layout header="default">
    <SEO
      title="Resume 4"
      description="State & Power: Konsep Kekuasaan dalam Kehidupan Bernegara - Resume 4"
    />
    <section style={{ padding: "80px 0" }}>
      <div className="container">
        <div style={{ marginBottom: "32px" }}>
          <small style={{ opacity: 0.7 }}>
            Module • Resume 4 • Pendidikan Kewarganegaraan (MUB1102)
          </small>
          <h1 style={{ margin: "8px 0 12px" }}>
            State & Power: Konsep Kekuasaan dalam Kehidupan Bernegara
          </h1>
          <p style={{ lineHeight: 1.7, maxWidth: "740px", margin: 0 }}>
            Juan Matthew Ciputra (NIM: 20266122004) — Program Studi Manajemen.
            Materi Perkuliahan Minggu ke-3 (Sub-CPMK 1): pengertian kekuasaan,
            sumber kekuasaan, tipologi otoritas Max Weber, serta pembagian
            kekuasaan dan checks and balances di Indonesia.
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
          <Link to="/resume-3">← Kembali ke Resume 3</Link>

          <Link
            to="/resume-5"
            style={{
              padding: "10px 18px",
              backgroundColor: "#333",
              color: "#fff",
              borderRadius: "6px",
              textDecoration: "none"
            }}
          >
            Lanjut ke Resume 5 →
          </Link>
        </div>
      </div>
    </section>
  </Layout>
);

export default Resume4Page;