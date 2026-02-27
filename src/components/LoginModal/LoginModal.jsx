import React, { useState } from "react";
import "./LoginModal.css";
import guitarImg from "../../assets/loginEntryPointPost.webp";
import heartImg from "../../assets/loginEntryPointFavorite.webp";
import profileImg from "../../assets/loginEntryPointChat.webp";
import logoOlx from "../../assets/olx_logo_2025.svg";
import { useAuth } from "../../context/authContext";

function LoginModal({ show, onClose }) {
  const [step, setStep] = useState("main"); 
  const [phone] = useState("");
  const [email, setEmail] = useState("");
  const {googleLogin} = useAuth();

  const slides = [
    {
      image: guitarImg,
      text: "Help us become one of the safest places to buy and sell",
    },
    {
      image: heartImg,
      text: "Close deals from the comfort of your home",
    },
    {
      image: profileImg,
      text: "Keep all your favourites in one place",
    },
  ];

  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const isPhoneValid = phone.length === 10;
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  

  
  if (!show) return null;

  const handleGoogleLogin = async () => {
    try {
      await googleLogin();
      onClose();
    } catch (err) {
      console.error(err);
      alert("Google login failed"+err);
    }
  };

  
  return (
    <div className="modal-overlay">
      <div className="login-modal">
        <button className="close-btn" onClick={onClose}>
          ×
        </button>

        {step === "main" && (
          <>
            <div className="carousel-container">
              <img
                src={slides[current].image}
                alt="slide"
                className="carousel-image"
              />

              <div className="carousel-text">{slides[current].text}</div>

              <i
                className="bi bi-chevron-left carousel-arrow left"
                onClick={prevSlide}
              ></i>
              <i
                className="bi bi-chevron-right carousel-arrow right"
                onClick={nextSlide}
              ></i>
            </div>

            <div className="login-buttons">
              <button
                className="btn phone-btn"
                onClick={() => setStep("phone")}
              >
                <i className="bi bi-phone phone"></i>
                Continue with phone
              </button>

              <button className="btn google-btn" onClick={handleGoogleLogin}>
                <i className="bi bi-google google"></i>
                Continue with Google
              </button>

              <div className="or-divider">
                <span>OR</span>
              </div>

              <button className="email-link" onClick={() => setStep("email")}>
                Login with Email
              </button>
            </div>

            <div className="login-footer">
              <p>All your personal details are safe with us.</p>
              <p className="terms">
                If you continue, you are accepting
                <span className="terms-conditions">
                  {" "}
                  OLX Terms and Conditions and Privacy Policy
                </span>
              </p>
            </div>
          </>
        )}
        {step === "phone" && (
          <div className="phone-container">
            <button className="back-btn" onClick={() => setStep("main")}>
              ←
            </button>

            <img src={logoOlx} alt="phone" className="phone-image" />

            <h5 className="input-label">Enter your phone number</h5>

            <div className="phone-input-container">
              <span className="country-code">+91</span>
              <input
                type="text"
                value={phone}
                placeholder="Enter 10 digit number"
              />
            </div>

            <button
              className={`next-btn ${isPhoneValid ? "enabled" : ""}`}
              disabled={!isPhoneValid} 
            >
              Next
            </button>

            <p className="phone-info">
              Your contact number is never shared with external parties nor do
              we use it to spam you in any way.
            </p>
            <div id="recaptcha-container"></div>
          </div>
        )}
        
        
        {step === "email" && (
          <div className="phone-container">
            <button className="back-btn">
              ←
            </button>

            <img src={logoOlx} alt="email" className="phone-image" />

            <h5 className="input-label">Enter your email to login</h5>

            <label style={{ fontSize: "14px", fontWeight: "500" }}>Email</label>

            <div className="phone-input-container" style={{ marginTop: "6px" }}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                style={{
                  padding: "10px",
                  border: "none",
                  width: "100%",
                }}
              />
            </div>

            <div className="email-warning-box">
              If you are a new user please select any other login option from
              previous page.
            </div>

            <button
              className={`next-btn ${isEmailValid ? "enabled" : ""}`}
              disabled={!isEmailValid}
            >
              Next
            </button>

            <p className="phone-info">
              Your email is never shared with external parties nor do we use it
              to spam you in any way.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default LoginModal;
