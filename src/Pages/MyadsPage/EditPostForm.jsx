import React, { useState, useEffect } from "react";
import "./EditPostForm.css";
import { useAuth } from "../../context/authContext";
import { db } from "../../firebase";
import { doc, updateDoc, getDoc, serverTimestamp } from "firebase/firestore";
import { uploadImageToCloudinary } from "../../utils/uploadimage";
import Navbar from "../../components/Navbar/Navbar";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function EditPostForm() {
  const { adId } = useParams();
  const { user } = useAuth();
  const [adData, setAdData] = useState(null);
  const navigate = useNavigate();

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
  const [category, setCategory] = useState("");
  const [images, setImages] = useState(Array(20).fill(null));
  const [errors] = useState({});

  useEffect(() => {
    const fetchAd = async () => {
      const docRef = doc(db, "posts", adId);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        const data = docSnap.data();
        setAdData(data);

        setYear(data.year || "");
        setKm(data.km || "");
        setFuel(data.fuel || "");
        setTransmission(data.transmission || "");
        setOwner(data.owner || "");
        setTitle(data.title || "");
        setDesc(data.description || "");
        setPrice(data.price || "");
        setState(data.state || "");
        setName(data.userName || user?.displayName || "");
        setCategory(data.category || "");

        const imgs = Array(20).fill(null);
        (data.images || []).forEach((url, i) => {
          imgs[i] = url;
        });
        setImages(imgs);
      }
    };
    fetchAd();
  }, [adId, user]);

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
    e.preventDefault();
    if (!user) return alert("You must be logged in");

    try {
      const updatedImages = [];

      for (let i = 0; i < images.length; i++) {
        if (!images[i]) continue;

        if (typeof images[i] !== "string") {
          const url = await uploadImageToCloudinary(images[i]);
          updatedImages.push(url);
        } else {
          updatedImages.push(images[i]);
        }
      }

      const adRef = doc(db, "posts", adId);
      await updateDoc(adRef, {
        year,
        km,
        fuel,
        transmission,
        owner,
        title,
        description: desc,
        price,
        state,
        category,
        images: updatedImages,
        updatedAt: serverTimestamp(),
      });

      alert("Ad updated successfully!");
      navigate("/myads");
    } catch (error) {
      console.error("Error updating ad:", error);
      alert(error.message);
    }
  };

  const indiaStates = [
    "Tamil Nadu",
    "Karnataka",
    "Kerala",
    "Maharashtra",
    "Delhi",
  ];
  return (
    <>
      <Navbar />
      <div className="form-cont pt-3 px-5">
        {!adData ? (
          <p className="mt-5">Loading...</p>
        ) : (
          <form onSubmit={handleSubmit} className="p-4  col-12 col-lg-6 mt-5">
            <h5 className="fw-bold mb-lg-4">SELECTED CATEGORY</h5>
            <div className="d-flex gap-3 justify-content-between justify-content-md-start mb-3">
              <span>
                {category}/{category}
              </span>
            </div>
            <hr />

            <h5 className="fw-bold mb-lg-4">INCLUDE SOME DETAILS</h5>
            <label>Brand *</label>
            <select
              className="form-select mb-3 p-md-3"
              value={adData.brand || ""}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value=""></option>
              <option disabled>All Brand</option>
              <option>Maruti</option>
              <option>Hyundai</option>
            </select>

            <label>Year *</label>
            <input
              type="text"
              className={`form-control p-md-3 ${errors.year && "is-invalid"}`}
              value={year}
              onChange={(e) => setYear(e.target.value)}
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
            />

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
            />

            <label className="mt-3">Description *</label>
            <textarea
              maxLength={4096}
              rows={4}
              className="form-control"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
            />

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

            <h5>UPLOAD / REMOVE PHOTOS</h5>
            <div className="photo-grid">
              {images.map((img, index) => (
                <div
                  key={index}
                  className={`photo-box ${index === 0 ? "first-box" : ""}`}
                >
                  {img ? (
                    <>
                      <img
                        src={
                          typeof img === "string"
                            ? img
                            : URL.createObjectURL(img)
                        }
                        alt={`img-${index}`}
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

            <h5>CONFIRM YOUR LOCATION</h5>

            <label className="mt-2">State *</label>
            <select
              className="form-select p-md-3 mb-5 mt-2"
              value={state}
              onChange={(e) => setState(e.target.value)}
            >
              <option value=""></option>
              {indiaStates.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>  
            <hr />
            <button
              className="btn btn-primary p-3"
              type="submit"
              disabled={!isFormValid}
            >
              Update Ad
            </button>
            <hr />
          </form>
        )}
      </div>
    </>
  );
}

export default EditPostForm;
