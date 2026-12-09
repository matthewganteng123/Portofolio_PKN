import { Link } from "gatsby";
import React, { Component } from "react";

const MODULE_ITEMS = [
  { id: "resume-1", label: "Resume 1", to: "/resume-1" },
  { id: "resume-2", label: "Resume 2", to: "/resume-2" },
  { id: "resume-3", label: "Resume 3", to: "/resume-3" },
  { id: "resume-4", label: "Resume 4", to: "/resume-4" },
  { id: "resume-5", label: "Resume 5", to: "/resume-5" }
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
      <li key="Module" className="pkn-module-item">
        <button
          type="button"
          className="pkn-module-btn"
          onClick={e => {
            e.preventDefault();
            e.stopPropagation();
            this.setState(prev => ({ moduleOpen: !prev.moduleOpen }));
          }}
        >
          <span>Module</span>
          <span>{moduleOpen ? "▴" : "▾"}</span>
        </button>

        {moduleOpen && (
          <div className="pkn-module-list">
            {MODULE_ITEMS.map(item => (
              <Link
                key={item.id}
                to={item.to}
                onClick={closeAllMenus}
                className="pkn-module-link"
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
      <header className={`site-header pkn-header ${menu ? "active" : ""}`}>
        <style>{`
          @keyframes pknFadeIn {
            from {
              opacity: 0;
              transform: translateY(-6px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .pkn-header .pkn-module-item {
            position: relative;
          }

          .pkn-header .pkn-module-btn {
            background: transparent;
            border: 0;
            padding: 0;
            font: inherit;
            color: inherit;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 4px;
          }

          .pkn-header .pkn-module-list {
            position: absolute;
            top: 100%;
            left: 0;
            min-width: 175px;
            margin-top: 8px;
            padding: 8px;
            background-color: #ffffff !important;
            border: 1px solid #d1d5db;
            border-radius: 8px;
            box-shadow: 0 10px 24px rgba(0, 0, 0, 0.16);
            z-index: 9999;
            display: flex !important;
            flex-direction: column !important;
            gap: 4px;
            animation: pknFadeIn 0.18s ease forwards;
          }

          .pkn-header .pkn-module-list a.pkn-module-link {
            display: block !important;
            padding: 8px 12px !important;
            color: #111827 !important;
            background-color: transparent !important;
            text-decoration: none !important;
            font-size: 14px !important;
            border-radius: 6px;
            white-space: nowrap;
          }

          .pkn-header .pkn-module-list a.pkn-module-link:hover {
            background-color: #f3f4f6 !important;
            color: #000000 !important;
          }

          @media (max-width: 767px) {
            .pkn-header .menu {
              display: none;
            }

            .pkn-header.active .menu {
              display: block;
              position: fixed;
              top: 56px;
              left: 0;
              right: 0;
              background: #141416;
              padding: 12px 18px 16px;
              border-top: 1px solid rgba(255, 255, 255, 0.08);
              box-shadow: 0 12px 24px rgba(0, 0, 0, 0.25);
              z-index: 9998;
              animation: pknFadeIn 0.22s ease forwards;
            }

            .pkn-header.active .menu ul {
              display: flex;
              flex-direction: column;
              margin: 0;
              padding: 0;
              list-style: none;
            }

            .pkn-header.active .menu ul li {
              padding: 8px 0;
              border-bottom: 1px solid rgba(255, 255, 255, 0.07);
            }

            .pkn-header.active .menu ul li:last-child {
              border-bottom: 0;
            }

            .pkn-header.active .menu ul li a,
            .pkn-header.active .pkn-module-btn {
              color: #ffffff;
              text-decoration: none;
              font-size: 14px;
              width: 100%;
              justify-content: space-between;
            }

            .pkn-header.active .pkn-module-list {
              position: static !important;
              margin-top: 8px;
              padding: 6px 10px !important;
              background-color: rgba(255, 255, 255, 0.08) !important;
              border: 0;
              box-shadow: none;
              animation: pknFadeIn 0.18s ease forwards;
            }

            .pkn-header.active .pkn-module-list a.pkn-module-link {
              color: #f9fafb !important;
              padding: 7px 8px !important;
              font-size: 13px !important;
            }

            .pkn-header.active .pkn-module-list a.pkn-module-link:hover {
              background-color: rgba(255, 255, 255, 0.12) !important;
              color: #ffffff !important;
            }
          }
        `}</style>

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
                this.setState(prevState => ({
                  menu: !prevState.menu,
                  moduleOpen: prevState.menu ? false : prevState.moduleOpen
                }));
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