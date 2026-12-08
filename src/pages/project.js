import React, { Component } from "react";
import { Link } from "gatsby";
import Layout from "../components/layout";
import SEO from "../components/seo";

const PROJECTS_DATA = [
  {
    id: 1,
    title: "Aplikasi & Website Portofolio",
    category: "Web Development",
    description:
      "Pengembangan antarmuka web responsif menggunakan React dan Gatsby dengan struktur komponen modular.",
    stack: ["React", "Gatsby", "JavaScript", "CSS"],
    link: "https://github.com",
    linkLabel: "Lihat Repository"
  },
  {
    id: 2,
    title: "Sistem & Manajemen Data Operasional",
    category: "Web & Data",
    description:
      "Pembaruan, validasi, dan pengelolaan data operasional serta pemeliharaan halaman web berbasis modul.",
    stack: ["Web", "Database", "UI/UX"],
    link: "",
    linkLabel: ""
  },
  {
    id: 3,
    title: "Landing Page & Portal Informasi",
    category: "Frontend",
    description:
      "Pembuatan halaman informasi dan registrasi dengan tata letak bersih serta navigasi yang jelas.",
    stack: ["HTML", "CSS", "React"],
    link: "",
    linkLabel: ""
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
    const categories = ["All", "Web Development", "Web & Data", "Frontend"];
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
                Kumpulan proyek dan pengalaman pengembangan yang telah dikerjakan.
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
                <article
                  key={project.id}
                  style={{
                    border: "1px solid #ddd",
                    borderRadius: "8px",
                    padding: "20px",
                    backgroundColor: "#fff"
                  }}
                >
                  <small style={{ opacity: 0.7 }}>{project.category}</small>
                  <h2 style={{ margin: "8px 0 10px", fontSize: "1.25rem" }}>
                    {project.title}
                  </h2>
                  <p style={{ marginBottom: "14px", lineHeight: 1.6 }}>
                    {project.description}
                  </p>

                  <div
                    style={{
                      display: "flex",
                      gap: "8px",
                      flexWrap: "wrap",
                      marginBottom: "16px"
                    }}
                  >
                    {project.stack.map(tech => (
                      <span
                        key={tech}
                        style={{
                          fontSize: "0.8rem",
                          padding: "4px 10px",
                          backgroundColor: "#f2f2f2",
                          borderRadius: "4px"
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {project.linkLabel || "Lihat Proyek"}
                    </a>
                  ) : null}
                </article>
              ))}
            </div>

            <div style={{ marginTop: "36px" }}>
              <Link to="/">← Kembali ke Beranda</Link>
            </div>
          </div>
        </section>
      </Layout>
    );
  }
}