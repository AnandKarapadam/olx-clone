import React,{useState,useEffect} from "react";
import { collection,getDocs } from "firebase/firestore";
import { db } from "../../firebase";
import { useAuth } from "../../context/authContext";
import "./Home.css";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/FooterTemp";
import CategoryBar from "../../components/CategoryBar/CategoryBar";
import banner_Img from "../../assets/banner.jpg";
import cars from "../../assets/car.png";
import bikes from "../../assets/bike.png";
import properties from "../../assets/property.png";
import electrolics from "../../assets/electronics.png";
import mobiles from "../../assets/mobiles.png";
import commerce from "../../assets/commercial.png";
import jobs from "../../assets/jobs.png";
import furniture from "../../assets/furniture.png";
import fashion from "../../assets/fashion.png";
import pet from "../../assets/pets.png";
import book from "../../assets/books.png";
import services from "../../assets/service.png";
import ad_Img from '../../assets/ss.png';
import car1 from '../../assets/products/car1.avif'
import car2 from '../../assets/products/car2.avif'
import car3 from '../../assets/products/car3.avif'
import car4 from '../../assets/products/car4.jpg';
import car5 from '../../assets/products/car5.jpg';
import bike1 from '../../assets/products/bike1.avif';
import bike2 from '../../assets/products/bike2.webp';
import bike3 from '../../assets/products/bike3.avif';
import dog1 from '../../assets/products/dog1.webp';
import house1 from '../../assets/products/house1.avif';
import jacket1 from '../../assets/products/jacket1.jpg';
import mobile1 from '../../assets/products/mobile1.webp';
import pc1 from '../../assets/products/pc1.webp';
import table1 from '../../assets/products/table1.jpg';
import sofa1 from '../../assets/products/sofa1.jpg';
import laptop1 from '../../assets/products/laptop1.webp';
import treadmill1 from '../../assets/products/treadmill1.jpg';
import tv1 from '../../assets/products/tv1.webp';
import villa1 from '../../assets/products/villa1.jpg';
import camera1 from '../../assets/products/camera1.jpg';
import office1 from '../../assets/products/office1.avif'

import ProductCards from "../../components/ProductCards/ProductCards";
import { useSearchParams } from "react-router-dom";


function Home() {
  const { user } = useAuth();
  const [firebaseProducts, setFirebaseProducts] = useState([]);
  const categories = [
    { name: "Cars", img: cars },
    { name: "Bikes", img: bikes },
    { name: "Properties", img: properties },
    { name: "Electronics & Appliances", img: electrolics },
    { name: "Mobiles", img: mobiles },
    { name: "Commercial Vehicle & Spares", img: commerce },
    { name: "Jobs", img: jobs },
    { name: "Furniture", img: furniture },
    { name: "Fashion", img: fashion },
    { name: "Pets", img: pet },
    { name: "Books, Sports & Hobbies", img: book },
    { name: "Services", img: services },
  ];

  useEffect(() => {
  const fetchAds = async () => {
    const snapshot = await getDocs(collection(db, "posts"));

    const ads = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

   
    const filteredAds = user
      ? ads.filter((ad) => ad.userId !== user.uid)
      : ads;

    setFirebaseProducts(filteredAds);
  };

  fetchAds();
}, [user]);
  const [searchParams] = useSearchParams();
  const categoryParams = searchParams.get("category")||'All'
  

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

  const [allProductsList] = useState(allProducts);
  const mergedProducts = [...allProductsList,...firebaseProducts];
    const filteredProducts = !categoryParams||categoryParams==='All'?mergedProducts:mergedProducts.filter((product)=>product.category==categoryParams)
  
    
  return (
    <>
      <Navbar />
      <CategoryBar  />
      <div className="px-5">
        <div className="banner-img mb-4 mt-3">
          <img className="w-100" src={banner_Img} alt="" />
        </div>
        <div className="banner-video"></div>
        <div className="category-card-grid mt-5">
          {categories?.map((item, index) => (
            <div key={index} className="">
              <div className="cat-card text-center">
                <div className="cat-img-card">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="img-fluid cat-img-80"
                  />
                </div>
                <p className="mt-2 text-center fw-bold">{item.name}</p>
              </div>
            </div>
          ))}
        </div>
        <h1 className="text-light mt-2 mb-3">Fresh recomendations</h1>
        <ProductCards products={filteredProducts} />
        <div className="ad_banner mt-5 mb-5 w-100">
            <img src={ad_Img} alt="" className="img-fluid" />
        </div>
      </div>
    </>
  );
}

export default Home;
