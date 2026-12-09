import React, { Component } from "react";
import bannerImg from "../images/backgroundv2.png";

export default class Banner extends Component {
  render() {
    const { data } = this.props;
    const bannerList = (data && data.bannerList) || [];

    return (
      <div className="banner pkn-banner">
        <style>{`
          .pkn-banner {
            position: relative;
            overflow: hidden;
            min-height: 540px;
            display: flex;
            align-items: center;
          }

          .pkn-banner-bg {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            object-fit: cover;
            object-position: 50% 45%;
            display: block;
          }

          .pkn-banner-overlay {
            position: absolute;
            inset: 0;
            background: rgba(0, 0, 0, 0.45);
            z-index: 1;
          }

          .pkn-banner .container {
            position: relative;
            z-index: 2;
          }

          .pkn-banner .banner-details {
            margin-top: -20px;
            padding: 0;
          }

          .pkn-banner-subtitle {
            font-size: 18px;
            margin-bottom: 8px;
            display: block;
          }

          .pkn-banner-title {
            font-size: 42px;
            line-height: 1.15;
          }

          /* Khusus layar HP */
          @media (max-width: 20px) {
            .pkn-banner {
              min-height: 340px;
            }

            .pkn-banner-bg {
              object-position: 50% 30%;
            }

            .pkn-banner .banner-details {
              margin-top: -20px;
              padding: 0 12px;
            }

            .pkn-banner-subtitle {
              font-size: 13px;
              margin-bottom: 6px;
            }

            .pkn-banner-title {
              font-size: 22px;
              line-height: 1.25;
            }
          }
        `}</style>

        <img
          src={bannerImg}
          alt="Banner Personal Portofolio Pendidikan Kewarganegaraan"
          className="pkn-banner-bg"
        />
        <div className="pkn-banner-overlay" />

        <div className="container">
          <div className="banner-details">
            <span className="pkn-banner-subtitle">Selamat Datang di...</span>
            <h1 className="pkn-banner-title">
              Personal Portofolio Pendidikan Kewarganegaraan
            </h1>
            <ul className="sub-data">
              {bannerList.map((item, index) => {
                return <li key={index}>{item}</li>;
              })}
            </ul>
          </div>
        </div>
      </div>
    );
  }
}