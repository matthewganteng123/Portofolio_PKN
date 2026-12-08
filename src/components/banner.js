import React, { Component } from "react";
import bannerImg from "../images/backgroundv2.png";

export default class Banner extends Component {
  render() {
    const { data } = this.props;
    const bannerList = (data && data.bannerList) || [];

    return (
      <div className="banner" style={{ position: "relative", overflow: "hidden" }}>
        <img
          src={bannerImg}
          alt="Banner Personal Portofolio Pendidikan Kewarganegaraan"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "50% 50%",
            display: "block",
          }}
        />
        <div
          className="container"
          style={{ position: "relative", zIndex: 2 }}
        >
          <div
            className="banner-details"
            style={{ marginTop: "-350px" }}
          >
            <span>Selamat Datang di...</span>
            <h1>Personal Portofolio Pendidikan Kewarganegaraan</h1>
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