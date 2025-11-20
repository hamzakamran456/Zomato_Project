/* eslint-disable no-unused-vars */
import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import "../styles/reels.css";
import { Link, useLocation } from "react-router-dom";

const ReelsFeed = ({
  fetchSaved = false,
  items = null,
  onSave = null,
  showNav = true,
}) => {
  const [videos, setVideos] = useState(items || []);
  const [counts, setCounts] = useState({});
  const videoRefs = useRef(new Map());
  const containerRef = useRef(null);
  const location = useLocation();

  const getVideoSrc = (videoField) => {
    if (!videoField) return "";
    if (typeof videoField === "string") return videoField;

    try {
      const raw =
        videoField.data || (videoField.buffer ? videoField.buffer : null);
      if (!raw) return "";
      const bytes = raw instanceof Uint8Array ? raw : Uint8Array.from(raw);
      const blob = new Blob([bytes], { type: "video/mp4" });
      return URL.createObjectURL(blob);
    } catch (e) {
      return "";
    }
  };

  // Fetch videos
  useEffect(() => {
    if (items && Array.isArray(items)) {
      setVideos(items);
      return;
    }

    const url = fetchSaved
      ? "http://localhost:3000/api/food/saved"
      : "http://localhost:3000/api/food";

    axios
      .get(url, { withCredentials: true })
      .then((response) => {
        const data = response.data;

        // Saved videos
        if (fetchSaved && data.savedFoods) {
          const mapped = (data.savedFoods || []).map((item) => {
            const food = item.food || item;
            return {
              ...food,
              video: getVideoSrc(food.video),
              saved: true,
              likeCount: 0,
              saveCount: 0,
              commentsCount: 0,
              liked: false,
            };
          });
          setVideos(mapped);
          return;
        }

        // General / Home videos
        const videoData =
          data.foods || data.foodItems || (Array.isArray(data) ? data : []);
        setVideos(
          videoData.map((f) => ({
            ...f,
            video: getVideoSrc(f.video),
          }))
        );
      })
      .catch((err) => {
        console.error("Error fetching videos:", err);
        setVideos([]);
      });
  }, [fetchSaved, items]);

  // Initialize counts
  useEffect(() => {
    if (!videos || videos.length === 0) return;
    const initial = {};
    videos.forEach((v) => {
      const id = v._id || v.id;
      initial[id] = {
        likes:
          typeof v.likeCount === "number"
            ? v.likeCount
            : typeof v.likes === "number"
            ? v.likes
            : 0,
        saves:
          typeof v.saveCount === "number"
            ? v.saveCount
            : typeof v.saves === "number"
            ? v.saves
            : 0,
        comments:
          typeof v.commentsCount === "number"
            ? v.commentsCount
            : typeof v.comments === "number"
            ? v.comments
            : 0,
        liked: !!v.liked,
        saved: !!v.saved,
      };
    });
    setCounts(initial);
  }, [videos]);

  // Intersection observer for autoplay/pause
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const videoEl = entry.target;
          if (entry.isIntersecting) videoEl.play().catch(() => {});
          else videoEl.pause();
        });
      },
      { threshold: 0.75 }
    );

    videoRefs.current.forEach((videoEl) => {
      if (videoEl) observer.observe(videoEl);
    });

    return () => {
      observer.disconnect();
      videos.forEach((v) => {
        if (v.video && v.video.startsWith("blob:"))
          URL.revokeObjectURL(v.video);
      });
    };
  }, [videos]);

  const setVideoRef = (id) => (el) => {
    if (!el) {
      videoRefs.current.delete(id);
      return;
    }
    videoRefs.current.set(id, el);
  };

  // LIKE toggle
  async function likeVideo(item) {
    const id = item._id;
    setCounts((prev) => {
      const prevCnt = prev[id] || {
        likes: 0,
        liked: false,
        saves: 0,
        saved: false,
        comments: 0,
      };
      const newLiked = !prevCnt.liked;
      return {
        ...prev,
        [id]: {
          ...prevCnt,
          liked: newLiked,
          likes: prevCnt.likes + (newLiked ? 1 : -1),
        },
      };
    });

    try {
      const response = await axios.post(
        "http://localhost:3000/api/food/like",
        { foodId: id },
        { withCredentials: true }
      );
      const isLiked =
        response.data.like ?? response.data.liked ?? response.status === 201;
      setCounts((prev) => ({
        ...prev,
        [id]: { ...prev[id], liked: !!isLiked },
      }));
    } catch (err) {
      console.error("Error liking video:", err);
      // revert
      setCounts((prev) => {
        const prevCnt = prev[id] || { likes: 0, liked: false };
        const revertedLiked = !prevCnt.liked;
        return {
          ...prev,
          [id]: {
            ...prevCnt,
            liked: revertedLiked,
            likes: prevCnt.likes + (revertedLiked ? 1 : -1),
          },
        };
      });
    }
  }

  // SAVE toggle
  async function saveVideo(item) {
    const id = item._id;
    setCounts((prev) => {
      const prevCnt = prev[id] || {
        saves: 0,
        saved: false,
        likes: 0,
        liked: false,
        comments: 0,
      };
      const newSaved = !prevCnt.saved;
      return {
        ...prev,
        [id]: {
          ...prevCnt,
          saved: newSaved,
          saves: prevCnt.saves + (newSaved ? 1 : -1),
        },
      };
    });

    try {
      const response = await axios.post(
        "http://localhost:3000/api/food/save",
        { foodId: id },
        { withCredentials: true }
      );

      const isSaved = response.data.save ?? response.data.saved ?? false;
      setCounts((prev) => ({
        ...prev,
        [id]: {
          ...prev[id],
          saved: !!isSaved,
          saves: Math.max(0, prev[id]?.saves ?? 0),
        },
      }));

      if (fetchSaved && !isSaved) {
        setVideos((prev) => prev.filter((v) => (v._id || v.id) !== id));
      }

      if (onSave && !isSaved) onSave(item);
    } catch (err) {
      console.error("Error saving video:", err);
      setCounts((prev) => {
        const prevCnt = prev[id] || { saves: 0, saved: false };
        const revertedSaved = !prevCnt.saved;
        return {
          ...prev,
          [id]: {
            ...prevCnt,
            saved: revertedSaved,
            saves: prevCnt.saves + (revertedSaved ? 1 : -1),
          },
        };
      });
    }
  }

  const addCommentStub = (video) => {
    const id = video._id || video.id;
    setCounts((prev) => {
      const prevCnt = prev[id] || { likes: 0, saves: 0, comments: 0 };
      return { ...prev, [id]: { ...prevCnt, comments: prevCnt.comments + 1 } };
    });
  };

  // reflect parent items updates
  useEffect(() => {
    if (items) setVideos(items);
  }, [items]);

  return (
    <div ref={containerRef} className="reels-container">
      <div className="reels-feed" role="list">
        {videos.length === 0 && (
          <div className="empty-message">No videos found.</div>
        )}
        {videos.map((item) => (
          <section
            key={item._id || item.id}
            className="reel-item"
            role="listitem"
          >
            <div className="reel-inner">
              <video
                ref={setVideoRef(item._id || item.id)}
                src={item.video}
                muted
                playsInline
                loop
                autoPlay
                preload="metadata"
                className="reel-video"
              />
              <div className="reel-overlay">
                <div className="reel-description" title={item.description}>
                  {item.description}
                </div>
                <Link
                  className="visit-store"
                  to={`/food-partner/${item.foodPartner}`}
                >
                  Visit store
                </Link>
              </div>
            </div>

            <div className="actions-column">
              <div
                className="action-item"
                onClick={() => likeVideo(item)}
                style={{ cursor: "pointer" }}
              >
                <span className="icon">
                  <i
                    className={
                      counts[item._id || item.id]?.liked
                        ? "fa-solid fa-heart"
                        : "fa-regular fa-heart"
                    }
                  ></i>
                </span>
                <small>{counts[item._id || item.id]?.likes ?? 0}</small>
              </div>

              <div
                className="action-item"
                onClick={() => saveVideo(item)}
                style={{ cursor: "pointer" }}
              >
                <span className="icon">
                  <i
                    className={
                      counts[item._id || item.id]?.saved
                        ? "fa-solid fa-floppy-disk"
                        : "fa-regular fa-floppy-disk"
                    }
                  ></i>
                </span>
                <small>{counts[item._id || item.id]?.saves ?? 0}</small>
              </div>

              <div
                className="action-item"
                onClick={() => addCommentStub(item)}
                style={{ cursor: "pointer" }}
              >
                <span className="icon">
                  <i className="fa-solid fa-comment"></i>
                </span>
                <small>{counts[item._id || item.id]?.comments ?? 0}</small>
              </div>
            </div>
          </section>
        ))}
      </div>

      {showNav && (
        <nav className="bottom-nav">
          <Link
            to="/"
            className={`nav-item ${location.pathname === "/" ? "active" : ""}`}
          >
            <div className="nav-icon">
              <i className="fa-regular fa-house"></i>
            </div>
            <div className="nav-label">Home</div>
          </Link>
          <Link
            to="/saved"
            className={`nav-item ${
              location.pathname === "/saved" ? "active" : ""
            }`}
          >
            <div className="nav-icon">
              <i className="fa-regular fa-floppy-disk"></i>
            </div>
            <div className="nav-label">Saved</div>
          </Link>
        </nav>
      )}
    </div>
  );
};

export default ReelsFeed;
