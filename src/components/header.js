import { Link } from "gatsby";
import React, { Component } from "react";

export default class Header extends Component {
  constructor(props) {
    super(props);
    this.state = {
      menu: false
    };
  }

  render() {
    const { data, header } = this.props;
    const { menu } = this.state;
    const menus = (data && Array.isArray(data.menus)) ? data.menus : [];
    const logoUrl =
      data && data.logo && data.logo.file ? data.logo.file.url : "";
    const siteName = (data && data.siteName) || "Portfolio";

    return (
      <header className={`site-header ${menu ? "active" : ""}`}>
        <div className="container">
          <div className="header-main">
            <div className="logo">
              <Link to="/">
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
                <ul
                  onClick={() => {
                    this.setState({
                      menu: false
                    });
                  }}
                >
                  <li key="home">
                    <Link to="/#home">Home</Link>
                  </li>
                  {menus
                    .filter(item => item === "Project" || item === "About")
                    .map(t => {
                      return (
                        <li key="Project">
                          <Link to={`/Project`}>Project</Link>
                        </li>
                      );
                    })}
                  {menus
                    .filter(item => item === "Service")
                    .map(t => {
                      return (
                        <li key="Service">
                          <Link to={`/#Service`}>Service</Link>
                        </li>
                      );
                    })}
                  {menus
                    .filter(item => item === "Blogs")
                    .map(t => {
                      return (
                        <li key="Blogs">
                          <Link to={`/#Blogs`}>Blogs</Link>
                        </li>
                      );
                    })}

                  {menus
                    .filter(item => item === "Work")
                    .map(t => {
                      return (
                        <li key="Work">
                          <Link to={`/#Work`}>Work</Link>
                        </li>
                      );
                    })}
                  {menus
                    .filter(item => item === "Testimonials")
                    .map(t => {
                      return (
                        <li key="Testimonials">
                          <Link to={`/#Testimonials`}>Testimonials</Link>
                        </li>
                      );
                    })}
                  {menus
                    .filter(item => item === "Photos")
                    .map(t => {
                      return (
                        <li key="Photos">
                          <Link to={`/#Photos`}>Photos</Link>
                        </li>
                      );
                    })}
                  {menus
                    .filter(item => item === "Contact")
                    .map(t => {
                      return (
                        <li key="Contact">
                          <Link to={`/#Contact`}>Contact</Link>
                        </li>
                      );
                    })}
                </ul>
              </div>
            ) : (
              <div className="menu">
                <ul
                  onClick={() => {
                    this.setState({
                      menu: false
                    });
                  }}
                >
                  <li key="home">
                    <Link to="/#home">Home</Link>
                  </li>
                  {menus
                    .filter(item => item === "Blogs")
                    .map(t => {
                      return (
                        <li key="blogs">
                          <Link to="/blogs">Blogs</Link>
                        </li>
                      );
                    })}
                  {menus
                    .filter(item => item === "Photos")
                    .map(t => {
                      return (
                        <li key="photos">
                          <Link to="/photos">Photos</Link>
                        </li>
                      );
                    })}
                </ul>
              </div>
            )}
          </div>
        </div>
      </header>
    );
  }
}