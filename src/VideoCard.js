import React, { useState } from "react";
import Swal from "sweetalert2";
import EditForm from "./EditForm";
import CommentSection from "./CommentSection";
import NotesSection from "./NotesSection";
import { logEvent } from "./eventLogger";

const VideoCard = ({ video, fetchVideos }) => {
  const [editing, setEditing] = useState(false);
  const [activeTab, setActiveTab] = useState(null); // "comments" or "notes"

  const showAlert = (msg, icon = "info") => Swal.fire({ text: msg, icon });

  return (
    <div className="card shadow-sm h-100">
      <iframe
        className="card-img-top"
        height="200"
        src={`https://www.youtube.com/embed/${video.id}`}
        title={video.snippet.title}
        style={{ borderRadius: "5px 5px 0 0" }}
      />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{video.snippet.title}</h5>
        <p className="card-text text-truncate">{video.snippet.description}</p>

        <div className="mb-2">
          <span className="badge bg-success me-2">
            👍 {video.statistics?.likeCount || 0}
          </span>
          <span className="badge bg-danger me-2">
            👎 {video.statistics?.dislikeCount || 0}
          </span>
        </div>

        <div className="d-flex flex-wrap gap-2 mb-2">
          <button
            className="btn btn-outline-primary btn-sm flex-grow-1"
            onClick={() => setEditing(true)}
          >
            ✏️ Edit
          </button>
          <button
            className={`btn btn-outline-success btn-sm flex-grow-1 ${
              activeTab === "comments" ? "active" : ""
            }`}
            onClick={() =>
              setActiveTab(activeTab === "comments" ? null : "comments")
            }
          >
            💬 Comments
          </button>
          <button
            className={`btn btn-outline-warning btn-sm flex-grow-1 ${
              activeTab === "notes" ? "active" : ""
            }`}
            onClick={() =>
              setActiveTab(activeTab === "notes" ? null : "notes")
            }
          >
            📝 Notes
          </button>
        </div>

        {editing && (
          <EditForm
            video={video}
            setEditing={setEditing}
            fetchVideos={fetchVideos}
          />
        )}

        {activeTab === "comments" && (
          <CommentSection
            video={video}
            setCommenting={() => setActiveTab(null)}
          />
        )}

        {activeTab === "notes" && <NotesSection video={video} />}
      </div>
    </div>
  );
};

export default VideoCard;
