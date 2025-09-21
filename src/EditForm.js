import React, { useState } from "react";
import Swal from "sweetalert2";
import { logEvent } from "./eventLogger";

const EditForm = ({ video, setEditing, fetchVideos }) => {
  const [title, setTitle] = useState(video.snippet.title);
  const [description, setDescription] = useState(video.snippet.description);

  const showAlert = (msg, icon = "info") => Swal.fire({ text: msg, icon });

  const handleUpdate = async () => {
    if (!title && !description)
      return showAlert("Enter title or description", "warning");

    try {
      const res = await fetch("http://localhost:5000/update-video", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ videoId: video.id, title, description }),
      });

      const data = await res.json();
      if (data.success) {
        fetchVideos();
        setEditing(false);
        showAlert("Video updated!", "success");

        // Log the update event
        logEvent("VIDEO_UPDATED", {
          videoId: video.id,
          newTitle: title,
          newDescription: description,
        });
      } else showAlert(data.error, "error");
    } catch (err) {
      showAlert(err.message, "error");
    }
  };

  return (
    <div className="mt-3 p-2 border rounded bg-light">
      <input
        className="form-control mb-2"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="New Title"
      />
      <textarea
        className="form-control mb-2"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="New Description"
      />
      <div className="d-flex gap-2">
        <button
          className="btn btn-success btn-sm flex-grow-1"
          onClick={handleUpdate}
        >
          Update
        </button>
        <button
          className="btn btn-secondary btn-sm flex-grow-1"
          onClick={() => setEditing(false)}
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default EditForm;
