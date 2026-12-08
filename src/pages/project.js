import React, { Component } from "react";
import { Link } from "gatsby";
import Layout from "../components/layout";
import SEO from "../components/seo";

const PROJECTS_DATA = [
  {
    id: 1,
    category: "Laporan",
    title: "Laporan Akhir",
    description:
      "Dokumentasi lengkap hasil observasi, wawancara, dan analisis evaluasi pelaksanaan Program Makan Bergizi Gratis (MBG) dalam perspektif Pendidikan Kewarganegaraan.",
    link: "https://github.com",
    linkLabel: "Cek disini!"
  },
  {
    id: 2,
    category: "Wawancara",
    title: "Wawancara Bersama Murid dan Orang tua",
    description:
      "Mewawancarai murid & orang tua terkait MBG, dan kesan apa yang mereka dapatkan setelah mengonsumsi MBG.",
    link: "https://www.youtube.com/watch?v=sqdHzVeoq6o",
    linkLabel: "Cek disini!"
  },
  {
    id: 3,
    category: "Presentasi",
    title: "Presentasi Kelompok",
    description:
      "Analisis pelaksanaan Program Makan Bergizi Gratis (MBG) ditinjau dari perspektif hak warga negara, kesejahteraan sosial, serta evaluasi langsung dari guru, siswa, dan orang tua.",
    link: "https://www.canva.com",
    linkLabel: "Cek disini!"
  }
];

export default class ProjectsPage extends Component {
  constructor(props) {
    super(props);
    this.state = {
      selectedCategory: "All"
    };
  }

  render() {
    const { selectedCategory } = this.state;
    const categories = ["All", "Laporan", "Wawancara", "Presentasi"];
    const filteredProjects =
      selectedCategory === "All"
        ? PROJECTS_DATA
        : PROJECTS_DATA.filter(item => item.category === selectedCategory);

    return (
      <Layout header="default">
        <SEO title="Projects" description="Daftar proyek yang telah dikerjakan" />
        <section style={{ padding: "80px 0" }}>
          <div className="container">
            <div style={{ marginBottom: "32px" }}>
              <h1 style={{ marginBottom: "10px" }}>Projects</h1>
              <p style={{ marginBottom: "20px" }}>
                Kumpulan tugas, dokumentasi wawancara, dan presentasi Pendidikan Kewarganegaraan.
              </p>

              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                {categories.map(cat => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => this.setState({ selectedCategory: cat })}
                    style={{
                      padding: "8px 16px",
                      cursor: "pointer",
                      border: "1px solid #333",
                      backgroundColor:
                        selectedCategory === cat ? "#333" : "#fff",
                      color: selectedCategory === cat ? "#fff" : "#333"
                    }}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                gap: "24px"
              }}
            >
              {filteredProjects.map(project => (
                <a
                  key={project.id}
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    textDecoration: "none",
                    color: "inherit",
                    display: "block"
                  }}
                >
                  <article
                    style={{
                      border: "1px solid #ddd",
                      borderRadius: "8px",
                      padding: "20px",
                      backgroundColor: "#fff",
                      height: "100%",
                      cursor: "pointer"
                    }}
                  >
                    <small
                      style={{
                        display: "block",
                        marginBottom: "6px",
                        opacity: 0.7
                      }}
                    >
                      {project.category}
                    </small>
                    <h2
                      style={{
                        display: "block",
                        clear: "both",
                        margin: "0 0 10px",
                        fontSize: "1.25rem"
                      }}
                    >
                      {project.title}
                    </h2>
                    <p style={{ marginBottom: "16px", lineHeight: 1.6 }}>
                      {project.description}
                    </p>

                    <span style={{ textDecoration: "underline", fontWeight: 600 }}>
                      {project.linkLabel || "Cek disini!"} →
                    </span>
                  </article>
                </a>
              ))}
            </div>

            <div style={{ marginTop: "36px" }}>
              <Link to="/resume-1">← Ke Resume 1</Link>
            </div>
          </div>
        </section>
      </Layout>
    );
  }
}