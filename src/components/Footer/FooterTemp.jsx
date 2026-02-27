import React from "react";
import "./Footer.css";
import './SecondFooter.css'
import faceBookImg from "../../assets/facebook.svg";
import instaImg from "../../assets/instagram24px.svg";
import youtube from "../../assets/youtube.svg";
import xImg from "../../assets/x.svg";
import whatsappImg from "../../assets/whatsapp.svg";
import linkedinImg from "../../assets/linkedin.svg";
import playStore from "../../assets/playstore_3x (1).webp";
import appStore from "../../assets/appstore_3x.webp";
import cartradeTechImg from "../../assets/cartrade_tech.svg";
import olxSvgImg from "../../assets/olx_2025.svg";
import carWaleImg from "../../assets/carwale.svg";
import bikeWaleImg from "../../assets/bikewale (1).svg";
import carTradeImg from "../../assets/cartrade.svg";
import mobilityImg from "../../assets/mobility.svg";

function Footer() {
  return (
    <div className="footer-container">
      <div className="main-footer py-4">
        <div className="container">
          <div className="row justify-content-between">
            <div className="col-md-2 footer-col">
              <h6 className="footer-heading">POPULAR LOCATIONS</h6>
              <p>Kolkata</p>
              <p>Mumbai</p>
              <p>Chennai</p>
              <p>Pune</p>
            </div>

            <div className="col-md-2 footer-col">
              <h6 className="footer-heading">TRENDING LOCATIONS</h6>
              <p>Bhubaneshwar</p>
              <p>Hyderabad</p>
              <p>Chandigarh</p>
              <p>Nashik</p>
            </div>

            <div className="col-md-2 footer-col">
              <h6 className="footer-heading">ABOUT US</h6>
              <p>About OLX India</p>
              <p>Tech@OLX</p>
              <p>Careers</p>
            </div>

            <div className="col-md-3 footer-col">
              <h6 className="footer-heading">OLX</h6>
              <p>Blog</p>
              <p>Help</p>
              <p>Sitemap</p>
              <p>Legal & Privacy Information</p>
              <p>Vulnerability Disclosure Program</p>
            </div>

            <div className="col-md-2 footer-col">
              <h6 className="footer-heading">FOLLOW US</h6>

              <div className="social-icons mb-2">
                <img src={faceBookImg} alt="" />
                <img src={instaImg} alt="" />
                <img src={youtube} alt="" />
                <img src={xImg} alt="" />
                <img src={whatsappImg} alt="" />
                <img src={linkedinImg} alt="" />
              </div>

              <button className="btn follow-btn btn-sm w-100 mb-1">
                <img src={playStore} alt="" />
              </button>
              <button className="btn follow-btn btn-sm w-100">
                <img src={appStore} alt="" />
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="ad-footer">
        <div className="container">
          
          <div className="ad-top d-flex align-items-center">
            <img src={cartradeTechImg} alt="main-logo" className="main-ad-img" />

            <div className="divider"></div>

            <div className="ad-images d-flex">
              <img src={olxSvgImg} alt="" />
              <img src={carWaleImg} alt="" />
              <img src={bikeWaleImg} alt="" />
              <img src={carTradeImg} alt="" />
              <img src={mobilityImg} alt="" />
            </div>
          </div>

          
          <div className="ad-bottom d-flex justify-content-between">
            <span>Help - Sitemap</span>
            <span>All rights reserved © 2006-2026 OLX</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;
