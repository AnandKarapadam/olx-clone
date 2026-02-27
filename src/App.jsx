import React from "react";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/FooterTemp";
import Home from "./Pages/Home/Home";
import { Routes, Route } from "react-router-dom";
import PostAdCategory from "./Pages/PostAdCat/PostAdCategory";
import ProtectedRoute from "./routes/ProtectedRoutes";
import MyadsPage from "./Pages/MyadsPage/MyadsPage";
import EditPostForm from "./Pages/MyadsPage/EditPostForm";
import ProductDetails from "./Pages/ProductDetail/ProductDetails";
function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/post-ad"
          element={
            <ProtectedRoute>
              <PostAdCategory />
            </ProtectedRoute>
          }
        />
        <Route
          path="/myads"
          element={
            <ProtectedRoute>
              <MyadsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/myads/edit/:adId"
          element={
            <ProtectedRoute>
              <EditPostForm />
            </ProtectedRoute>
          }
        />
        <Route path="/item/:id" element={<ProductDetails />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
