import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "../css/profile.css";

const Profile = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [showServiceModal, setShowServiceModal] = useState(false);

  const profilelinks = [
    { name: "Dashboard", to: "/profile" },
    { name: "My Blogs", to: "/profile/myblogs" },
    { name: "Favorite Blogs", to: "/profile/favoriteblogs" },
    { name: "Liked Blogs", to: "/profile/likedblogs" }
  ];

  useEffect(() => {
    if (
      location.pathname === "/profile/myblogs" ||
      location.pathname === "/profile/favoriteblogs" ||
      location.pathname === "/profile/likedblogs"
    ) {
      setShowServiceModal(true);
    } else {
      setShowServiceModal(false);
    }
  }, [location]);

  const handleClose = () => {
    setShowServiceModal(false);
    navigate("/profile");
  };

  return (
    <div className="profile-container">

      <div className="profile-sidebar">
        <h2 className="sidebar-title">My Profile</h2>

        {profilelinks.map((item, i) => (
          <Link className="profile-link" to={item.to} key={i}>
            {item.name}
          </Link>
        ))}
      </div>

      <div className="profile-content">
        <Outlet />
      </div>

      {showServiceModal && (
        <div className="service-overlay">
          <div className="service-box">
            <button className="close-btn" onClick={handleClose}>✖</button>
            <h2>🚧 Service Not Available Yet</h2>
            <p>This feature is under development. Please check back later.</p>
          </div>
        </div>
      )}

    </div>
  );
};

export default Profile;