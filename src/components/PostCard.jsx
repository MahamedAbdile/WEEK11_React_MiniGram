import React from "react";
import { Heart } from "lucide-react";

function PostCard({ post, onLike }) {
  const { id, username, imageUrl, caption, likes } = post;

  return (
    <div className="post">
      {/* Header */}
      <div className="post-header">
        <div className="avatar">{username.charAt(0).toUpperCase()}</div>
        <div className="username">{username}</div>
      </div>

      {/* Image */}
      <img className="post-image" src={imageUrl} alt={caption} />

      {/* Actions + Likes */}
      <div className="post-actions">
        <button
          className="like-button"
          onClick={() => onLike(id)}
          aria-label="Like post"
        >
          <Heart />
        </button>

        <div className="likes-count">{likes} likes</div>
      </div>

      {/* Caption */}
      <div className="post-caption">
        <span className="username">{username}</span>
        <span>{caption}</span>
      </div>
    </div>
  );
}

export default PostCard;
