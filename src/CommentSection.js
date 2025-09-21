import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { FaTrash } from "react-icons/fa";
import { logEvent } from "./eventLogger";

const CommentSection = ({ video, setCommenting }) => {
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]);
  const [replying, setReplying] = useState(null);
  const [replyText, setReplyText] = useState("");

  const showAlert = (msg, icon = "info") => Swal.fire({ text: msg, icon });

  const fetchComments = async () => {
    try {
      const res = await fetch(`http://localhost:5000/comments/${video.id}`);
      const data = await res.json();
      if (data.success) setComments(data.comments);
    } catch (err) {
      showAlert(err.message, "error");
    }
  };

  useEffect(() => {
    fetchComments();
  }, []);

  const postComment = async () => {
    if (!comment) return showAlert("Comment cannot be empty", "warning");
    try {
      const res = await fetch("http://localhost:5000/comment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ videoId: video.id, comment }),
      });
      const data = await res.json();
      if (data.success) {
        setComment("");
        fetchComments();
        showAlert("Comment posted!", "success");

        logEvent("COMMENT_POSTED", {
          videoId: video.id,
          comment,
          commentId: data.data.id,
        });
      } else showAlert(data.error, "error");
    } catch (err) {
      showAlert(err.message, "error");
    }
  };

  const postReply = async (commentId) => {
    if (!replyText) return showAlert("Reply cannot be empty", "warning");
    try {
      const res = await fetch("http://localhost:5000/reply-comment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ commentId, replyText }),
      });
      const data = await res.json();
      if (data.success) {
        setReplyText("");
        setReplying(null);
        fetchComments();
        showAlert("Reply posted!", "success");

        logEvent("REPLY_POSTED", {
          videoId: video.id,
          parentCommentId: commentId,
          replyText,
          replyId: data.data.id,
        });
      } else showAlert(data.error, "error");
    } catch (err) {
      showAlert(err.message, "error");
    }
  };

  const deleteComment = async (commentId) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This comment will be deleted permanently!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    });

    if (!result.isConfirmed) return;

    try {
      const res = await fetch("http://localhost:5000/delete-comment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ commentId }),
      });
      const data = await res.json();
      if (data.success) {
        fetchComments();
        showAlert("Comment deleted!", "success");

        logEvent("COMMENT_DELETED", {
          videoId: video.id,
          commentId,
        });
      } else showAlert(data.error, "error");
    } catch (err) {
      showAlert(err.message, "error");
    }
  };

  return (
    <div className="mt-3 p-2 border rounded bg-light">
      <textarea
        className="form-control mb-2"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Write a comment..."
      />
      <div className="d-flex gap-2 mb-2">
        <button className="btn btn-info btn-sm flex-grow-1" onClick={postComment}>
          Post Comment
        </button>
        <button className="btn btn-secondary btn-sm flex-grow-1" onClick={() => setCommenting(false)}>
          Cancel
        </button>
      </div>

      {comments.map((c) => (
        <div key={c.id} className="mb-2 p-2 border rounded bg-white shadow-sm">
          <strong>{c.snippet.topLevelComment.snippet.authorDisplayName}:</strong>{" "}
          {c.snippet.topLevelComment.snippet.textDisplay}

          <div className="mt-1 d-flex gap-2">
            <button className="btn btn-sm btn-link p-0" onClick={() => setReplying(c.id)}>
              Reply
            </button>
            <button className="btn btn-sm btn-link text-danger p-0" onClick={() => deleteComment(c.snippet.topLevelComment.id)}>
              <FaTrash />
            </button>
          </div>

          {replying === c.id && (
            <div className="mt-2">
              <textarea
                className="form-control mb-1"
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="Write a reply..."
              />
              <div className="d-flex gap-2">
                <button className="btn btn-sm btn-info flex-grow-1" onClick={() => postReply(c.id)}>
                  Post Reply
                </button>
                <button className="btn btn-sm btn-secondary flex-grow-1" onClick={() => setReplying(null)}>
                  Cancel
                </button>
              </div>
            </div>
          )}

          {c.replies?.comments.map((r) => (
            <div key={r.id} className="ms-3 mt-2 p-2 border-start border-2 border-primary rounded bg-light d-flex justify-content-between align-items-start">
              <span>
                <strong>{r.snippet.authorDisplayName}:</strong> {r.snippet.textDisplay}
              </span>
              <button className="btn btn-sm btn-link text-danger p-0" onClick={() => deleteComment(r.id)}>
                <FaTrash />
              </button>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default CommentSection;
