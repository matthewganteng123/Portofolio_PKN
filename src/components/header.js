import { Link } from "gatsby";
import React, { Component } from "react";

const MODULE_ITEMS = [
  { id: "resume-1", label: "Resume 1", to: "/resume-1" },
  { id: "resume-2", label: "Resume 2", to: "/resume-2" },
  { id: "resume-3", label: "Resume 3", to: "/resume-3" },
  { id: "resume-3", label: "Resume 4", to: "/resume-4" },
  { id: "resume-3", label: "Resume 5", to: "/resume-5" }
];

export default class Header extends Component {
  constructor(props) {
    super(props);
    this.state = {
      menu: false,
      moduleOpen: false
    };
  }

  render() {
    const { data, header } = this.props;
    const { menu, moduleOpen } = this.state;
    const menus = data && Array.isArray(data.menus) ? data.menus : [];
    const logoUrl =
      data && data.logo && data.logo.file ? data.logo.file.url : "";
    const siteName = (data && data.siteName) || "Portfolio";

    const closeAllMenus = () => {
      this.setState({
        menu: false,
        moduleOpen: false
      });
    };

    const renderModuleDropdown = () => (
      <li
        key="Module"
        style={{
          position: "relative",
          display: "inline-block"
        }}
      >
        <button
          type="button"
          onClick={e => {
            e.preventDefault();
            e.stopPropagation();
            this.setState({ moduleOpen: !moduleOpen });
          }}
          style={{
            background: "transparent",
            border: "none",
            padding: 0,
            font: "inherit",
            color: "inherit",
            cursor: "pointer"
          }}
        >
          Module ▾
        </button>

        {moduleOpen && (
          <div
            style={{
              position: "absolute",
              top: "100%",
              left: 0,
              minWidth: "180px",
              backgroundColor: "#ffffff",
              border: "1px solid #dddddd",
              borderRadius: "6px",
              padding: "8px 12px",
              marginTop: "8px",
              boxShadow: "0 8px 20px rgba(0, 0, 0, 0.12)",
              zIndex: 9999,
              display: "flex",
              flexDirection: "column",
              gap: "8px"
            }}
          >
            {MODULE_ITEMS.map(item => (
              <Link
                key={item.id}
                to={item.to}
                onClick={closeAllMenus}
                style={{
                  display: "block",
                  padding: "4px 6px",
                  color: "#222222",
                  textDecoration: "none",
                  whiteSpace: "nowrap"
                }}
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </li>
    );

    const hasProjectMenu =
      menus.includes("Project") || menus.includes("About");
    const hasBlogsMenu = menus.includes("Blogs") || menus.length === 0;

    return (
      <header className={`site-header ${menu ? "active" : ""}`}>
        <div className="container">
          <div className="header-main">
            <div className="logo">
              <Link to="/" onClick={closeAllMenus}>
                {logoUrl ? (
                  <img src={logoUrl} alt="logo" />
                ) : (
                  <span>{siteName}</span>
                )}
              </Link>
            </div>
            <div
              className="responsive-menu"
              onClick={() => {
                this.setState({
                  menu: !menu
                });
              }}
            >
              <span></span>
            </div>
            {header === "home" ? (
              <div className="menu">
                <ul>
                  <li key="home">
                    <Link to="/#home" onClick={closeAllMenus}>
                      Home
                    </Link>
                  </li>
                  {hasProjectMenu && (
                    <li key="Project">
                      <Link to="/project" onClick={closeAllMenus}>
                        Project
                      </Link>
                    </li>
                  )}
                  {menus
                    .filter(item => item === "Service")
                    .map(() => (
                      <li key="Service">
                        <Link to="/#Service" onClick={closeAllMenus}>
                          Service
                        </Link>
                      </li>
                    ))}
                  {hasBlogsMenu && renderModuleDropdown()}
                  {menus
                    .filter(item => item === "Work")
                    .map(() => (
                      <li key="Work">
                        <Link to="/#Work" onClick={closeAllMenus}>
                          Work
                        </Link>
                      </li>
                    ))}
                  {menus
                    .filter(item => item === "Testimonials")
                    .map(() => (
                      <li key="Testimonials">
                        <Link to="/#Testimonials" onClick={closeAllMenus}>
                          Testimonials
                        </Link>
                      </li>
                    ))}
                  {menus
                    .filter(item => item === "Photos")
                    .map(() => (
                      <li key="Photos">
                        <Link to="/#Photos" onClick={closeAllMenus}>
                          Photos
                        </Link>
                      </li>
                    ))}
                  {menus
                    .filter(item => item === "Contact")
                    .map(() => (
                      <li key="Contact">
                        <Link to="/#Contact" onClick={closeAllMenus}>
                          Contact
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            ) : (
              <div className="menu">
                <ul>
                  <li key="home">
                    <Link to="/#home" onClick={closeAllMenus}>
                      Home
                    </Link>
                  </li>
                  {hasBlogsMenu && renderModuleDropdown()}
                  {menus
                    .filter(item => item === "Photos")
                    .map(() => (
                      <li key="photos">
                        <Link to="/photos" onClick={closeAllMenus}>
                          Photos
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </header>
    );
  }
}