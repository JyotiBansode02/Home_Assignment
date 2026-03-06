import React from "react";
import "./Blog.css"; 

function Blog() {
  const title = "10 Tips for Effective Time Management";
  const author = "John Doe";
  const description =
    "In today's fast-paced world, effective time management is crucial for success. Learn 10 tips to improve your time management skills and boost productivity.";
  const image = "https://picsum.photos/400/200";

  const containerStyle = {
    border: "1px solid #ccc",
    padding: "20px",
    margin: "20px auto",
    width: "400px",
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#f9f9f9",
  };

  const titleStyle = {
    fontSize: "20px",
    fontWeight: "bold",
    color: "#333",
    marginBottom: "10px",
  };

  const authorStyle = {
    fontSize: "14px",
    fontStyle: "italic",
    color: "#555",
    marginBottom: "15px",
  };

  const descriptionStyle = {
    fontSize: "16px",
    lineHeight: "1.5",
    color: "#444",
  };

  return (
    <div style={containerStyle} className="blog-container">
      <img src={image} alt="Blog Thumbnail" className="blog-image" />
      <h2 style={titleStyle}>{title}</h2>
      <p style={authorStyle}>By {author}</p>
      <p style={descriptionStyle}>{description}</p>
    </div>
  );
}

export default Blog;