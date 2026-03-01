import React, { useRef, useState, useEffect } from "react";
import "./Navbar.css";
import olxLogo from "../../assets/olx-newlogo.png";
import olxBtn from "../../assets/olx_pillbtn.png";
import profileImg from "../../assets/loginEntryPointChat.webp";
import LoginModal from "../LoginModal/LoginModal";
import { useAuth } from "../../context/authContext";
import { auth } from "../../firebase";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

function Navbar() {
  const { user, logOut, loading } = useAuth();
  const [location, setLocation] = useState("Kozhikode, Kerala");
  const [isFocused, setIsFocus] = useState(false);
  const [showList, setShowList] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const profileRef = useRef(null);
  const navigate = useNavigate();
  const [locationsList] = useState([
    "Kozhikode, Kerala",
    "Bangalore, Karnataka",
    "Chennai, Tamil Nadu",
    "Mumbai, Maharashtra",
    "Delhi, Delhi",
    "Hyderabad, Telangana",
    "Pune, Maharashtra",
    "Jaipur, Rajasthan",
    "Kolkata, West Bengal",
  ]);

  const inputRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfileDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleFocus = () => {
    setIsFocus(true);
    inputRef.current?.select();
    setShowList(true);
  };

  const handleBlur = () => {
    setIsFocus(false);
    setTimeout(() => setShowList(false), 150);
  };

  const handleChevronClick = () => {
    inputRef.current?.focus();
    inputRef.current?.select();
  };

  const handleItemClick = (item) => {
    setLocation(item);
    setShowList(false);
  };

  const handleSell = () => {
    if (!user) {
      setShowLogin(true);
    } else {
      navigate("/post-ad");
    }
  };

  const logout = async () => {
    await logOut(auth);
  };

  if (loading) return null;

  const handleProfileDropdown = () => {
    setShowProfileDropdown(!showProfileDropdown);
  };

  return (
    <>
      <nav className="navbar navbar-expand">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">
            <img className="nav-logo" src={olxLogo} alt="" />
          </a>
          <div className="collapse navbar-collapse">
            <ul className="navbar-nav">
              <li className="nav-item">
                <div
                  className={`location-container ${isFocused ? "focused" : ""}`}
                >
                  <div className="input-container">
                    <label>
                      <i className="bi bi-geo-alt"></i>
                    </label>
                    <input
                      type="text"
                      value={location}
                      id="location-input"
                      ref={inputRef}
                      onFocus={handleFocus}
                      onBlur={handleBlur}
                      onChange={(e) => setLocation(e.target.value)}
                    />
                    {showList && (
                      <ul className="location-dropdown">
                        <li className="dropdown-category">
                          USE YOUR CURRENT LOCATION
                        </li>
                        <li
                          className="dropdown-item current"
                          onMouseDown={() =>
                            handleItemClick("Kozhikode, Kerala")
                          }
                        >
                          <i className="bi bi-crosshair text-primary"></i>
                          Kozhikode, Kerala
                        </li>

                        <hr className="dropdown-separator" />

                        <li className="dropdown-category">RECENT LOCATIONS</li>
                        {locationsList.slice(0, 3).map((item, idx) => (
                          <li
                            key={idx}
                            className="dropdown-item"
                            onMouseDown={() => handleItemClick(item)}
                          >
                            <i className="bi bi-geo-alt dropdown-icon"></i>
                            {item}
                          </li>
                        ))}

                        <hr className="dropdown-separator" />

                        <li className="dropdown-category">POPULAR LOCATIONS</li>
                        {locationsList.slice(3).map((item, idx) => (
                          <li
                            key={idx}
                            className="dropdown-item"
                            onMouseDown={() => handleItemClick(item)}
                          >
                            <i className="bi bi-geo-alt dropdown-icon"></i>
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className={`bi bi-chevron-right nav-chevron ${
                      isFocused ? "open" : ""
                    }`}
                    viewBox="0 0 16 16"
                    id="chevron-right"
                    onClick={handleChevronClick}
                  >
                    <path
                      fillRule="evenodd"
                      d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708"
                    />
                  </svg>
                </div>
              </li>

              <li className="nav-item search-li">
                <div className="search-container">
                  <input
                    type="text"
                    className="search-input"
                    placeholder='Search "properties"'
                  />
                  <button className="search-btn">
                    <i id="search" className="bi bi-search"></i>
                  </button>
                </div>
              </li>

              <li className="nav-item nav-right">
                {user ? (
                  <>
                    <div className="wishlist-icon-container">
                      <i id="heart" className="bi bi-suit-heart"></i>
                      <p className="icon-text">Wishlist</p>
                    </div>

                    <div className="wishlist-icon-container">
                      <i className="bi bi-chat"></i>
                      <p className="icon-text">Chat</p>
                    </div>

                    <div
                      ref={profileRef}
                      className="profile-container"
                      onClick={handleProfileDropdown}
                    >
                      <img
                        src={profileImg}
                        alt="profile"
                        className="profile-img"
                      />

                      {showProfileDropdown && (
                        <div className="profile-dropdown">
                          <ul>
                            <li className="profile-header">
                              <img src={profileImg} alt="" />
                              <strong className="truncate">
                                {user?.displayName ||
                                  user?.email?.split("@")[0]}
                              </strong>
                              <br />
                            </li>
                            <hr />
                            <li
                              className="my-adslink"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <Link
                                className="text-decoration-none text-dark d-flex gap-3"
                                to="/myads"
                              >
                                <i className="bi bi-card-list"></i> My Ads
                              </Link>
                            </li>
                            <li>
                              <i className="bi bi-journal-text"></i>Buy
                              Business Packages
                            </li>
                            <li>
                              <i className="bi bi-gear"></i>Settings
                            </li>
                            <li>
                              <i className="bi bi-question-circle"></i>Help
                            </li>
                            <li className="logout" onClick={logout}>
                              <i className="bi bi-box-arrow-left"></i>Logout
                            </li>
                          </ul>
                        </div>
                      )}
                    </div>

                    <i
                      className="bi bi-bell"
                      style={{
                        fontSize: "25px",
                        cursor: "pointer",
                      }}
                    ></i>
                  </>
                ) : (
                  <>
                    <div
                      className="wishlist-icon-container"
                      onClick={() => setShowLogin(true)}
                    >
                      <i id="heart" className="bi bi-suit-heart"></i>
                      <p className="icon-text">Wishlist</p>
                    </div>

                    <div
                      className="wishlist-icon-container"
                      onClick={() => setShowLogin(true)}
                    >
                      <i className="bi bi-person"></i>
                      <p className="icon-text">Login</p>
                    </div>
                  </>
                )}

                <button className="sell_btn">
                  <img
                    className="sell-img"
                    onClick={handleSell}
                    src={olxBtn}
                    alt=""
                  />
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <LoginModal show={showLogin} onClose={() => setShowLogin(false)} />
    </>
  );
}

export default Navbar;