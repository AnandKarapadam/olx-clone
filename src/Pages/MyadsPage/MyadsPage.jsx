    import React, { useEffect, useState } from "react";
    import Navbar from "../../components/Navbar/Navbar";
    import CategoryBar from "../../components/CategoryBar/CategoryBar";
    import "./MyadsPage.css";
    import noPublication from "../../assets/no-publications.webp";
    import { useAuth } from "../../context/authContext";
    import { db } from "../../firebase";
    import { collection, query, where, getDocs } from "firebase/firestore";
    import { useNavigate } from "react-router-dom";
    import { deleteDoc,doc } from "firebase/firestore";

    function MyadsPage() {
    let { user } = useAuth();
    const navigate = useNavigate();
    const [userAds, setUserAds] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUserAds = async () => {
        if (!user) return;
        const postsRef = collection(db, "posts");
        const q = query(postsRef, where("userId", "==", user.uid));
        const querySnapshot = await getDocs(q);
        const ads = querySnapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
        }));
        setUserAds(ads);
        setLoading(false);
        };
        fetchUserAds();
    }, [user]);
    const handleDelete = async (adId) => {
        const confirmDelete = window.confirm(
        "Are you sure you want to delete this ad? This action cannot be undone."
        );
        if (!confirmDelete) return;

        try {
        await deleteDoc(doc(db, "posts", adId));
        alert("Ad deleted successfully!");
        setUserAds((prev) => prev.filter((ad) => ad.id !== adId));
        } catch (error) {
        console.error("Error deleting ad:", error);
        alert("Failed to delete the ad. Try again later.");
        }
    };
    
    return (
        <>
        <Navbar />
        <CategoryBar />

        {loading?(
            <p className="mt-5">Loading...</p>
        ):(
            <div className="page">
            <div className="ads-label">ADS</div>

            {userAds.length === 0 ? (
            <main className="empty-state">
                <img
                src={noPublication}
                alt="No publications illustration"
                className="empty-state__image"
                />

                <h1 className="empty-state__title">
                You haven't listed anything yet
                </h1>
                <p className="empty-state__subtitle">
                Let go of what you <br /> don't use anymore
                </p>

                <button className="empty-state__button" onClick={()=>navigate('/post-ad')}>start selling</button>
            </main>
            ) : (
            <main className="ads-list-grid mt-5">
                {userAds.map((ad) => (
                <div key={ad.id} className="ad-card">
                    {ad.images && ad.images[0] && (
                    <img
                        src={ad.images[0]}
                        alt={ad.title}
                        className="ad-card-image"
                    />
                    )}
                    <div className="ad-card-content">
                        <p className="ad-card-price fw-bold text-dark mb-0">₹ {ad.price}</p>
                        <h3 className="fs-6 fw-1 text-secondary mt-0">{ad.year}-{ad.km}km</h3>
                    <h3 className="ad-card-title mb-2 text-secondary">{ad.title}-{ad.description}</h3>
                    
                    
                    <div className="con-btn">
                        <button onClick={()=>navigate(`/myads/edit/${ad.id}`)} className="ad-card-button">Edit</button>
                        <button className="ad-card-button-del" onClick={()=>handleDelete(ad.id)}>Delete</button>
                    </div>
                    </div>
                </div>
                ))}
            </main>
            )}
        </div>
        )}
        </>
    );
    }

    export default MyadsPage;
