import React, { useState, useEffect } from "react";
import "../../styles/profile.css";
import { useParams } from "react-router-dom";
import axios from "axios";

const ProfilePage = () => {
  const { id } = useParams();
  const [profile, setProfile] = useState(null);
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    axios
      .get(`http://localhost:3000/api/food-partner/${id}`, {
        withCredentials: true,
      })
      .then((response) => {
        setProfile(response.data.foodPartner);
        setVideos(response.data.foodPartner.foodItems);
      });
  }, [id]);

  return (
    <div className="profile-wrapper">
      <div className="profile-page">
        <div className="profile-card">
          {/* Header */}
          <div className="profile-header">
            <div className="profile-meta">
              <img
                src="https://images.unsplash.com/photo-1754653099086-3bddb9346d37?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw0Nnx8fGVufDB8fHx8fA%3D%3D"
                alt="avatar"
                className="profile-avatar"
              />
              <div className="profile-info">
                <h2 className="profile-business">{profile?.name}</h2>
                <p className="profile-address">{profile?.address}</p>
              </div>
            </div>

            <div className="profile-stats">
              <div className="profile-stat">
                <span className="profile-stat-label">total meals</span>
                <span className="profile-stat-value">
                  {profile?.totalMeals}
                </span>
              </div>
              <div className="profile-stat">
                <span className="profile-stat-label">customer serve</span>
                <span className="profile-stat-value">
                  {profile?.customersServed}
                </span>
              </div>
            </div>
          </div>
          <hr className="profile-sep" />
          {/* Grid */}
          <div className="profile-grid">
            {videos.map((v) => (
              <div key={v.id} className="profile-grid-item">
                <video
                  className="profile-grid-video"
                  src={v.video}
                  muted
                  style={{ objectFit: "cover", width: "100%", height: "100%" }}
                ></video>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
