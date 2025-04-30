import React, { useState } from "react";
import "../stylesheets/blogs.css";

const Blogs = () => {
  const [expandedPost, setExpandedPost] = useState(null);

  const blogPosts = [
    {
      title: "Web Development Trends 2023",
      excerpt: "Exploring the latest frameworks and technologies...",
      content:
        "We create fascinating websites that catch attention while meeting business requirements.",
      date: "May 15, 2023",
    },
    {
      title: "The Art of Responsive Design",
      excerpt: "Crafting visually captivating, responsive websites...",
      content:
        "Our team specializes in creating user-friendly, responsive websites.",
      date: "June 2, 2023",
    },
    {
      title: "SEO Strategies That Work",
      excerpt: "Enhance your website's presence with smart SEO...",
      content:
        "Content structure with strategic keywords drives organic traffic.",
      date: "June 18, 2023",
    },
  ];

  const toggleExpand = (index) => {
    setExpandedPost(expandedPost === index ? null : index);
  };

  return (
    <div className="blogs-container">
      {/* Hero Section Matching Home Page */}
      <div className="blogs-hero">
        <div className="hero-content">
          <h1>
            Latest <span>Insights</span>
          </h1>
          <p>Expert perspectives on digital innovation</p>
        </div>
      </div>

      {/* Blog Posts Grid */}
      <div className="posts-container">
        {blogPosts.map((post, index) => (
          <article
            key={index}
            className={`post-card ${expandedPost === index ? "expanded" : ""}`}
          >
            <div className="post-header">
              <span className="post-date">{post.date}</span>
              <h2>{post.title}</h2>
            </div>
            <div className="post-content">
              <p className="excerpt">{post.excerpt}</p>
              {expandedPost === index && (
                <p className="full-content">{post.content}</p>
              )}
            </div>
            <button className="read-toggle" onClick={() => toggleExpand(index)}>
              {expandedPost === index ? "Show Less" : "Read More"}
            </button>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Blogs;
