import React, { useState } from "react";
import "./PostAdCategory.css";
import { useNavigate } from "react-router-dom";
import PostForm from "./PostForm";
function PostAdCategory() {
  const [selected, setSelected] = useState(null);
  let navigate = useNavigate();
  const [formDisplay,setFormDisplay] = useState(false);

  const handleCategoryClick = (cat) => {
    setSelected(cat);
  };
  const handleChangeCategory = () => {
    setFormDisplay(false);
    setSelected(null);
  };
  function handleFormOpen(){
    setFormDisplay(true);
  }
  const categories = [
  { name: "Cars", icon: "bi-car-front" },
  { name: "Properties", icon: "bi-house-door" },
  { name: "Mobiles", icon: "bi-phone" },
  { name: "Jobs", icon: "bi-briefcase" },
  { name: "Bikes", icon: "bi-bicycle" },
  { name: "Electronics & Appliances", icon: "bi-tv" },
  { name: "Commercial Vehicle & Spares", icon: "bi-truck" },
  { name: "Furniture", icon: "bi-lamp" },
  { name: "Fashion", icon: "bi-bag" },
  { name: "Books, Sports & Hobbies", icon: "bi-book" },
  { name: "Pets", icon: "bi-heart" },
  { name: "Services", icon: "bi-tools" },
];

  return (
    <>
      <div className="navbar-container">
        <button className="arrow-btn" onClick={() => setSelected(null)}>
          <i onClick={()=>navigate('/')} className="bi bi-arrow-left navbar-arrow"></i>
        </button>
      </div>
    <h3 className="text-center post-ad-head">POST YOUR AD</h3>
      <div className="container category">
        <div className="card category-card">
            {formDisplay?(<PostForm category={selected} onChangeCategory={handleChangeCategory}/>):
            (
                <div className="row g-0">
            
            <div
              className={`col-md-6 category-left ${
                selected ? "d-none d-md-block" : ""
              }`}
            >
              <h5 className="category-title">CHOOSE A CATEGORY</h5>

              {categories.map((item, index) => (
                <div
                  key={index}
                  className={`category-row ${
                    selected === item.name ? "active-row" : ""
                  }`}
                  onClick={()=>handleCategoryClick(item.name)}
                >
                  <div className="d-flex align-items-center">
                    <i  className={`${item.icon} me-3`}></i>
                    <span>{item.name}</span>
                  </div>
                  <i className="bi bi-chevron-right"></i>
                </div>
              ))}
            </div>

            
            {selected && (
              <div className="col-md-6 col-12 category-right">
                <div className="mobile-sub-wrapper">
                  <div className="category-row active-row">
                    <div className="d-flex align-items-center" onClick={handleFormOpen}>
                      <i className="bi bi-car-front me-2"></i>
                      <span>{selected}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
            )}
          
        </div>
      </div>
    </>
  );
}

export default PostAdCategory;
