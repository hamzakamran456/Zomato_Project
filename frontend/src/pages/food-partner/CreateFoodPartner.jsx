import React, { useState, useRef, useEffect } from "react";
import "../../styles/create-food.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const CreateFoodPartner = () => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [videoFile, setVideoFile] = useState(null);
  const [videoURL, setVideoURL] = useState("");
  const videoRef = useRef(null);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  // Handle video selection
  const handleVideoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    handleFile(file);
  };

  const handleFile = (file) => {
    if (!file) return;
    if (videoURL) URL.revokeObjectURL(videoURL);
    const url = URL.createObjectURL(file);
    setVideoFile(file);
    setVideoURL(url);
  };

  // Drag & Drop
  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer?.files?.[0];
    if (file) handleFile(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "copy";
  };

  // Cleanup object URL on unmount
  useEffect(() => {
    return () => {
      if (videoURL) URL.revokeObjectURL(videoURL);
    };
  }, [videoURL]);

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!videoFile) {
      alert("Please select a video");
      return;
    }

    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", description);
    formData.append("video", videoFile);

    try {
      // Send request with credentials (cookie)
      const response = await axios.post(
        "http://localhost:3000/api/food",
        formData,
        {
          withCredentials: true, // important: sends cookie for auth
        }
      );

      console.log("Food created:", response.data);
      alert("Food uploaded successfully!");

      // Reset form
      setName("");
      setDescription("");
      setVideoFile(null);
      setVideoURL("");
      navigate("/"); // redirect if needed
    } catch (err) {
      console.error("Error creating food:", err);
      alert(
        err.response?.data?.message ||
          "Failed to create food. Are you logged in?"
      );
    }
  };

  return (
    <main className="create-food-page">
      <form className="create-food-form" onSubmit={handleSubmit}>
        <header className="form-header">
          <h1 className="form-title">Create Food</h1>
          <p className="form-sub">
            Upload a short video, give it a name, and add a description.
          </p>
        </header>

        <label className="field">
          <span className="label">Food video</span>
          <input
            ref={inputRef}
            type="file"
            accept="video/*"
            onChange={handleVideoChange}
            style={{ display: "none" }}
          />

          <div
            className="video-preview"
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onClick={() => inputRef.current?.click()}
          >
            {videoURL ? (
              <video
                ref={videoRef}
                src={videoURL}
                controls
                muted
                className="preview-media"
              />
            ) : (
              <div className="preview-empty">
                <div className="upload-text">
                  Tap to upload or drag and drop
                </div>
                <div className="upload-hint">
                  MP4, WEBM, 9:16 — up to ~30MB
                </div>
              </div>
            )}
          </div>

          {videoFile && (
            <div className="file-info">
              <div className="file-name">{videoFile.name}</div>
              <div className="file-size">
                {(videoFile.size / (1024 * 1024)).toFixed(1)} MB
              </div>
            </div>
          )}
        </label>

        <label className="field">
          <span className="label">Name</span>
          <input
            className="input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Spicy Paneer Wrap"
            required
          />
        </label>

        <label className="field">
          <span className="label">Description</span>
          <textarea
            className="textarea"
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Write a short description: ingredients, taste, spice level, etc."
            required
          />
        </label>

        <div className="actions">
          <button type="submit" className="btn-primary">
            Save Food
          </button>
        </div>
      </form>
    </main>
  );
};

export default CreateFoodPartner;
