import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { db } from "../../firebase";
import { collection, getDocs, query, where } from "firebase/firestore";
import "./ProductDetails.css";
import car1 from "../../assets/products/car1.avif";
import car2 from "../../assets/products/car2.avif";
import car3 from "../../assets/products/car3.avif";
import car4 from "../../assets/products/car4.jpg";
import car5 from "../../assets/products/car5.jpg";
import bike1 from "../../assets/products/bike1.avif";
import bike2 from "../../assets/products/bike2.webp";
import bike3 from "../../assets/products/bike3.avif";
import dog1 from "../../assets/products/dog1.webp";
import house1 from "../../assets/products/house1.avif";
import jacket1 from "../../assets/products/jacket1.jpg";
import mobile1 from "../../assets/products/mobile1.webp";
import pc1 from "../../assets/products/pc1.webp";
import table1 from "../../assets/products/table1.jpg";
import sofa1 from "../../assets/products/sofa1.jpg";
import laptop1 from "../../assets/products/laptop1.webp";
import treadmill1 from "../../assets/products/treadmill1.jpg";
import tv1 from "../../assets/products/tv1.webp";
import villa1 from "../../assets/products/villa1.jpg";
import camera1 from "../../assets/products/camera1.jpg";
import office1 from "../../assets/products/office1.avif";
import { useAuth } from "../../context/authContext";
import Navbar from "../../components/Navbar/Navbar";
import CategoryBar from "../../components/CategoryBar/CategoryBar";

function ProductDetails() {
  const { id } = useParams();
  let { user } = useAuth();
  const [myPosts, setMyPosts] = useState([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  function formatDate(date) {
    if (!date) return "";

    const now = new Date();
    const d = new Date(date);

    const diffTime = now - d;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0 && d.getDate() === now.getDate()) return "Today";
    if (diffDays === 1 || (diffDays === 0 && d.getDate() === now.getDate() - 1))
      return "Yesterday";

    return d.toLocaleDateString("en-US", { month: "short", day: "2-digit" });
  }
  const allProducts = [
    {
      id: 1,
      title: "Hyundai i20 Sportz 2022",
      price: 750000,
      category: "Cars",
      images: [car1, car2],
      location: "Kochi, Kerala",
      createdAt: "2026-02-15",
      description:
        "Well maintained Hyundai i20, single owner, insurance valid.",
      year: 2022,
      km: 18000,
    },
    {
      id: 2,
      title: "Royal Enfield Classic 350",
      price: 145000,
      category: "Bikes",
      images: [bike1],
      location: "Calicut, Kerala",
      createdAt: "2026-02-18",
      description: "Excellent condition, no accidents.",
      year: 2021,
      km: 12000,
    },
    {
      id: 3,
      title: "2BHK Flat for Sale",
      price: 4200000,
      category: "Properties",
      images: [house1],
      location: "Thrissur, Kerala",
      createdAt: "2026-02-10",
      description: "Spacious 2BHK apartment near main road.",
    },
    {
      id: 4,
      title: "iPhone 14 Pro 128GB",
      price: 78000,
      category: "Mobiles",
      images: [mobile1],
      location: "Kochi",
      createdAt: "2026-02-12",
      description: "Almost new condition with box and charger.",
    },
    {
      id: 5,
      title: "Dell Inspiron i5 Laptop",
      price: 45000,
      category: "Electronics & Appliances",
      images: [laptop1],
      location: "Malappuram",
      createdAt: "2026-02-09",
      description: "8GB RAM, 512GB SSD, good battery backup.",
    },
    {
      id: 6,
      title: "Maruti Swift 2019",
      price: 520000,
      category: "Cars",
      images: [car3],
      location: "Kannur",
      createdAt: "2026-02-11",
      description: "Petrol model, well serviced.",
      year: 2019,
      km: 45000,
    },
    {
      id: 7,
      title: "Yamaha R15 V4",
      price: 165000,
      category: "Bikes",
      images: [bike2],
      location: "Palakkad",
      createdAt: "2026-02-17",
      description: "Single owner, showroom condition.",
      year: 2023,
      km: 5000,
    },
    {
      id: 8,
      title: "Office Space for Rent",
      price: 35000,
      category: "Commercial Vehicle & Spares",
      images: [office1],
      location: "Ernakulam",
      createdAt: "2026-02-14",
      description: "1200 sqft commercial office space.",
    },
    {
      id: 9,
      title: "Wooden Sofa Set",
      price: 25000,
      category: "Furniture",
      images: [sofa1],
      location: "Kozhikode",
      createdAt: "2026-02-08",
      description: "Teak wood sofa set, 3+1+1.",
    },
    {
      id: 10,
      title: "Men's Leather Jacket",
      price: 3500,
      category: "Fashion",
      images: [jacket1],
      location: "Kochi",
      createdAt: "2026-02-06",
      description: "Brand new imported leather jacket.",
    },
    {
      id: 11,
      title: "Golden Retriever Puppy",
      price: 15000,
      category: "Pets",
      images: [dog1],
      location: "Malappuram",
      createdAt: "2026-02-05",
      description: "Vaccinated 2-month-old puppy.",
    },
    {
      id: 12,
      title: "Study Table",
      price: 4000,
      category: "Furniture",
      images: [table1],
      location: "Thrissur",
      createdAt: "2026-02-03",
      description: "Compact study table in good condition.",
    },
    {
      id: 13,
      title: "Honda City 2020 VX",
      price: 890000,
      category: "Cars",
      images: [car4],
      location: "Kochi",
      createdAt: "2026-02-01",
      description: "Top model, automatic transmission.",
      year: 2020,
      km: 28000,
    },
    {
      id: 14,
      title: "Samsung 55 inch Smart TV",
      price: 42000,
      category: "Electronics & Appliances",
      images: [tv1],
      location: "Kannur",
      createdAt: "2026-02-02",
      description: "4K Ultra HD Smart TV.",
    },
    {
      id: 15,
      title: "Hero Splendor Plus",
      price: 60000,
      category: "Bikes",
      images: [bike3],
      location: "Calicut",
      createdAt: "2026-01-30",
      description: "Low maintenance commuter bike.",
      year: 2018,
      km: 35000,
    },
    {
      id: 16,
      title: "Gaming PC RTX 3060",
      price: 85000,
      category: "Electronics & Appliances",
      images: [pc1],
      location: "Ernakulam",
      createdAt: "2026-01-29",
      description: "High performance gaming PC.",
    },
    {
      id: 17,
      title: "3BHK Villa",
      price: 8500000,
      category: "Properties",
      images: [villa1],
      location: "Palakkad",
      createdAt: "2026-01-27",
      description: "Luxury villa with parking space.",
    },
    {
      id: 18,
      title: "Canon DSLR Camera",
      price: 38000,
      category: "Electronics & Appliances",
      images: [camera1],
      location: "Kochi",
      createdAt: "2026-01-26",
      description: "Canon EOS 1500D with kit lens.",
    },
    {
      id: 19,
      title: "Treadmill for Sale",
      price: 18000,
      category: "Books, Sports & Hobbies",
      images: [treadmill1],
      location: "Malappuram",
      createdAt: "2026-01-25",
      description: "Almost new treadmill, rarely used.",
    },
    {
      id: 20,
      title: "Toyota Innova Crysta 2021",
      price: 1650000,
      category: "Cars",
      images: [car5],
      location: "Thrissur",
      createdAt: "2026-01-22",
      description: "Diesel automatic, top condition.",
      year: 2021,
      km: 22000,
    },
  ];

  useEffect(() => {
    if (!user) {
      return;
    }
    const fetchMyAds = async () => {
      try {
        const q = query(
          collection(db, "posts"),
          where("userId", "==", user.uid),
        );
        const querySnapshot = await getDocs(q);

        const userPosts = querySnapshot.docs.map((doc) => {
          const data = doc.data();
          return {
            id: doc.id,
            ...data,
            createdAt: data.createdAt?.toDate?.().toISOString() || "",
          };
        });

        setMyPosts(userPosts);
      } catch (error) {
        console.error("Error fetching user posts:", error);
      }
    };

    fetchMyAds();
  }, [user]);
  let product = null;

  if (!id) return <p>Invalid product</p>;

  product = myPosts.find((p) => p.id === id);

  if (!product) {
    const numericId = Number(id);
    product = allProducts.find((p) => p.id === numericId);
  }

  const nextImage = () => {
    if (!product?.images) return;
    setCurrentImageIndex((prev) => (prev + 1) % product.images.length);
  };

  const prevImage = () => {
    if (!product?.images) return;
    setCurrentImageIndex(
      (prev) => (prev - 1 + product.images.length) % product.images.length,
    );
  };
  if (!product) return <p>Loading product...</p>;
  return (
    <div>
      <Navbar />
      <CategoryBar />
      <section className="hero-strip">
        <div className="hero-actions">
          <button className="icon-btn" type="button" aria-label="Share">
            <i className="bi bi-share"></i>
          </button>
          <button className="icon-btn" type="button" aria-label="Save">
            <i className="bi bi-heart"></i>
          </button>
        </div>

        <button
          className="hero-nav hero-nav-left"
          type="button"
          aria-label="Previous image"
          onClick={prevImage}
        >
          <i className="bi bi-chevron-left"></i>
        </button>
        <button
          className="hero-nav hero-nav-right"
          type="button"
          aria-label="Next image"
          onClick={nextImage}
        >
          <i className="bi bi-chevron-right"></i>
        </button>

        <div className="hero-frame">
          <img
            className="hero-img"
            src={product?.images?.[currentImageIndex]}
            alt={product?.title || "Product"}
          />
          <div className="hero-watermark">olx</div>
        </div>
      </section>

      <main className="py-4">
        <div className="container">
          <div className="row g-4">
            <div className="col-12 col-lg-8 order-2 order-lg-1">
              <div className="card soft-card mb-3">
                <div className="card-body">
                  <h1 className="h4 mt-2 mb-1 fw-semibold">{product.title}</h1>
                </div>
              </div>

              <div className="card soft-card mb-3">
                <div className="card-body">
                  <h2 className="h5 fw-semibold mb-3">Overview</h2>
                  <div className="row g-3">
                    <div className="col-12 col-md-4">
                      <div className="overview-item">
                        <div className="overview-ico">
                          <i className="bi bi-speedometer2"></i>
                        </div>
                        <div className="overview-txt">
                          <div className="overview-k">mileage</div>
                          <div className="overview-v">{product?.km} km</div>
                        </div>
                      </div>
                    </div>
                    <div className="col-12 col-md-4">
                      <div className="overview-item">
                        <div className="overview-ico">
                          <i className="bi bi-geo-alt"></i>
                        </div>
                        <div className="overview-txt">
                          <div className="overview-k">Location</div>
                          <div className="overview-v">{product?.location}</div>
                        </div>
                      </div>
                    </div>
                    <div className="col-12 col-md-4">
                      <div className="overview-item">
                        <div className="overview-ico">
                          <i className="bi bi-calendar3"></i>
                        </div>
                        <div className="overview-txt">
                          <div className="overview-k">Posting date</div>
                          <div className="overview-v">
                            {formatDate(product.createdAt)}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card soft-card">
                <div className="card-body">
                  <h2 className="h5 fw-semibold mb-3">Description</h2>
                  <div className="desc-block">
                    <ul className="desc-list">
                      <li>{product.description}</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-12 col-lg-4 order-1 order-lg-2">
              <div className="card soft-card mb-3">
                <div className="card-body">
                  <div className="d-flex align-items-start justify-content-between gap-2">
                    <div className="price-tag">
                      ₹ {product.price.toLocaleString()}
                    </div>
                  </div>
                  <button
                    className="btn btn-primary w-100 mt-3 make-offer-btn"
                    type="button"
                  >
                    Make offer
                  </button>
                </div>
              </div>

              <div className="card soft-card mb-3">
                <div className="card-body">
                  <div className="d-flex align-items-start gap-3">
                    <div className="seller-avatar">H</div>
                    <div className="flex-grow-1">
                      <div className="seller-line">
                        <span className="seller-k">Posted by</span>
                        <span className="seller-v">Hail-X Fintech India</span>
                        <i className="bi bi-chevron-right ms-auto"></i>
                      </div>
                      <div className="seller-sub">Member since Feb 2026</div>
                    </div>
                  </div>

                  <div className="seller-stats">
                    <div className="seller-num">2</div>
                    <div className="seller-label">items listed</div>
                  </div>

                  <button
                    className="btn btn-outline-primary w-100 chat-btn"
                    type="button"
                  >
                    Chat with seller
                  </button>
                </div>
              </div>

              <div className="card soft-card mb-3 overflow-hidden">
                <div className="map-box">
                  <iframe
                    title="Location Map"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                    src={`https://www.google.com/maps?q=${product.location}&output=embed`}
                    ></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default ProductDetails;
