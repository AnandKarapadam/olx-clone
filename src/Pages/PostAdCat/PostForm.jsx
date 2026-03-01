import React, { useState } from "react";
import "./PostForm.css";
import { useAuth } from "../../context/authContext";
import { db } from "../../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { uploadImageToCloudinary } from "../../utils/uploadimage";
import { useNavigate } from "react-router-dom";

function PostForm({ category, onChangeCategory }) {
  let navigate = useNavigate();
  const { user } = useAuth();
  const [year, setYear] = useState("");
  const [km, setKm] = useState("");
  const [fuel, setFuel] = useState("");
  const [transmission, setTransmission] = useState("");
  const [owner, setOwner] = useState("");
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [price, setPrice] = useState("");
  const [state, setState] = useState("");
  const [name, setName] = useState(user?.displayName || "");
  const [errors, setErrors] = useState({});

  const [images, setImages] = useState(Array(20).fill(null));

  const handleImageChange = (e, index) => {
    const file = e.target.files[0];
    if (file) {
      const newImages = [...images];
      newImages[index] = file;
      setImages(newImages);
    }
  };
  const removeImage = (index) => {
    const newImages = [...images];
    newImages[index] = null;
    setImages(newImages);
  };

  const validateField = (field, value) => {
    if (!value) {
      setErrors((prev) => ({ ...prev, [field]: "This field is mandatory" }));
    } else {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const validateTitle = () => {
    if (title.length < 10) {
      setErrors((prev) => ({
        ...prev,
        title: "A minimum length of 10 characters is required.",
      }));
    } else {
      setErrors((prev) => ({ ...prev, title: "" }));
    }
  };

  const isFormValid = !!(
    year &&
    km &&
    fuel &&
    transmission &&
    owner &&
    title.length >= 10 &&
    desc &&
    price &&
    state &&
    name
  );

  const handleSubmit = async (e) => {
    console.log("handle");
    e.preventDefault();
    if (!user) {
      alert("You must logged in");
      return;
    }
    try {
      const imageUrls = [];

      for (let i = 0; i < images.length; i++) {
        if (images[i]) {
          console.log("Uploading image:", i);
          const imageUrl = await uploadImageToCloudinary(images[i]);
          console.log("Uploaded:", imageUrl);
          imageUrls.push(imageUrl);
        }
      }
      console.log("Saving to Firestore...");
      await addDoc(collection(db, "posts"), {
        userId: user.uid,
        userName: name,
        userEmail: user.email,
        category,
        year,
        km,
        fuel,
        transmission,
        owner,
        title,
        description: desc,
        price,
        state,
        location: state,
        images: imageUrls,
        createdAt: serverTimestamp(),
      });
      console.log("Saved successfully!");
      alert("Post created successfully!");
      navigate("/myads");
    } catch (error) {
      console.error("Error adding document: ", error);
      console.error("ERROR CODE:", error.code);
      console.error("FULL ERROR:", error);
      alert(error.message);
    }
  };
  console.log("Form valid:", isFormValid);
  console.log(user);
  return (
    <form onSubmit={handleSubmit} className="p-4 col-12 col-lg-6 ">
      <h5 className="fw-bold mb-lg-4">SELECTED CATEGORY</h5>
      <div className="d-flex gap-3 justify-content-between justify-content-md-start mb-3">
        <span>
          {category}/{category}
        </span>
        <span className="change-text" onClick={onChangeCategory}>
          Change
        </span>
      </div>

      <hr />

      <h5 className="fw-bold mb-lg-4">INCLUDE SOME DETAILS</h5>

      <label>Brand *</label>
      <select className="form-select mb-3 p-md-3">
        <option value=""></option>
        <option disabled style={{ fontWeight: "bold" }}>
          All Brand
        </option>
        <option>Maruti</option>
        <option>Hyundai</option>
      </select>

      <label>Year *</label>
      <input
        type="text"
        className={`form-control  p-md-3 ${errors.year && "is-invalid"}`}
        value={year}
        onChange={(e) => setYear(e.target.value)}
        onBlur={() => validateField("year", year)}
      />
      <div className="invalid-feedback">{errors.year}</div>

      <label className="mt-3 mt-md-4">Fuel *</label>
      <div className="btn-group-custom">
        {["CNG & Hybrids", "Diesel", "Electric", "LPG", "Petrol"].map(
          (item) => (
            <button
              key={item}
              type="button"
              className={`select-btn ${fuel === item ? "active-btn" : ""}`}
              onClick={() => setFuel(item)}
            >
              {item}
            </button>
          ),
        )}
      </div>

      <label className="mt-3 mt-md-4">Transmission *</label>
      <div className="btn-group-custom">
        {["Automatic", "Manual"].map((item) => (
          <button
            key={item}
            type="button"
            className={`select-btn ${transmission === item ? "active-btn" : ""}`}
            onClick={() => setTransmission(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <label className="mt-3 mt-md-4">KM Driven *</label>
      <input
        type="text"
        maxLength={6}
        className={`form-control p-md-3 ${errors.km && "is-invalid"}`}
        value={km}
        onChange={(e) => setKm(e.target.value)}
        onBlur={() => validateField("km", km)}
      />
      <small className="text-end d-block">{km.length}/6</small>
      <div className="invalid-feedback">{errors.km}</div>

      <label className="mt-3 mt-md-4">No. of Owners *</label>
      <div className="btn-group-custom">
        {["1st", "2nd", "3rd", "4th", "4+"].map((item) => (
          <button
            key={item}
            type="button"
            className={`select-btn ${owner === item ? "active-btn" : ""}`}
            onClick={() => setOwner(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <label className="mt-3">Ad title *</label>
      <input
        type="text"
        maxLength={70}
        className={`form-control p-md-3 ${errors.title && "is-invalid"}`}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onBlur={validateTitle}
      />
      <small className="text-danger">{errors.title}</small>
      <small className="text-end d-block">{title.length} / 70</small>

      <label className="mt-3">Description *</label>
      <textarea
        maxLength={4096}
        rows={4}
        className="form-control"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
      />
      <small>Include condition, features and reason for selling</small>
      <small className="text-end d-block">{desc.length} / 4096</small>

      <hr />

      <h5>SET A PRICE</h5>
      <label>Price *</label>
      <div className="input-group mb-3">
        <span className="input-group-text">₹</span>
        <input
          type="text"
          className="form-control p-md-3"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
      </div>

      <hr />

      <h5>UPLOAD UPTO 20 PHOTOS</h5>
      <div className="photo-grid">
        {images.map((img, index) => (
          <div
            key={index}
            className={`photo-box ${index === 0 ? "first-box" : ""}`}
          >
            {img ? (
              <>
                <img
                  src={URL.createObjectURL(img)}
                  alt={`upload-${index}`}
                  className="uploaded-img"
                />
                <button
                  type="button"
                  className="remove-img-btn"
                  onClick={() => removeImage(index)}
                >
                  ×
                </button>
              </>
            ) : (
              <>
                <label className="camera" htmlFor={`file-input-${index}`}>
                  <i className="bi bi-camera"></i>
                  <p>
                    <i className="bi bi-plus-circle"></i>
                  </p>
                </label>
                <input
                  type="file"
                  id={`file-input-${index}`}
                  style={{ display: "none" }}
                  accept="image/*"
                  onChange={(e) => handleImageChange(e, index)}
                />
              </>
            )}
          </div>
        ))}
      </div>

      <hr />

      <h5>CONFIRM YOUR LOCATION</h5>
      <label>State *</label>
      <select
        className="form-select p-md-3"
        value={state}
        onChange={(e) => setState(e.target.value)}
      >
        <option value=""></option>
        <option>Tamil Nadu</option>
        <option>Karnataka</option>
        <option>Kerala</option>
        <option>Maharashtra</option>
      </select>

      <hr />

      <h5>REVIEW YOUR DETAILS</h5>

      <div className="d-flex align-items-center gap-3">
        <div className="profile-wrapper">
          {user? (
            <img src={user.photoURL||"https://www.w3schools.com/howto/img_avatar.png"} alt="profile" className="profile-img" />
          ) : (
            <img
              src="https://www.w3schools.com/howto/img_avatar.png"
              alt="default"
              className="profile-img"
            />
          )}
          <div className="camera-overlay">
            <i className="bi bi-camera-fill"></i>
          </div>
        </div>

        <div className="flex-grow-1">
          <label>Name *</label>
          <input
            type="text"
            maxLength={30}
            className="form-control p-md-3"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <small className="text-end d-block">{name.length}/30</small>
        </div>
      </div>

      <div className="mt-3">
        <h6>Lets verify your account</h6>
        <p>We will send you a confirmation code by sms on the next step.</p>
      </div>

      <label>Mobile Phone Number *</label>
      <div className="input-group mb-3">
        <span className="input-group-text">+91</span>
        <input type="text" className="form-control p-md-3" />
      </div>

      <hr />

      <button
        className="btn btn-primary p-3"
        type="submit"
        disabled={!isFormValid}
      >
        Post Now
      </button>
    </form>
  );
}

export default PostForm;
