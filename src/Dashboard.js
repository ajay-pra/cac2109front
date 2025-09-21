import React, { useEffect, useState } from "react";
import VideoCard from "./VideoCard";

const Dashboard = () => {
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    fetchVideos();
  }, []);

  const fetchVideos = async () => {
    try {
      const res = await fetch("http://localhost:5000/my-videos");
      const data = await res.json();
      if (data.success) setVideos(data.videos);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container py-4">
      <h2 className="mb-4 text-center text-primary">🎬 My Videos</h2>
      <div className="row">
        {videos.map((video) => (
          <div key={video.id} className="col-md-6 col-lg-4 mb-4">
            <VideoCard video={video} fetchVideos={fetchVideos} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
