import React from "react";
import "./Tag.css";

const Tag = ({ tagName }) => {
  const getColor = (tag) => {
    switch (tag.toLowerCase()) {
      case "html":
        return "#ff9800";
      case "css":
        return "#00bcd4";
      case "javascript":
        return "#ffeb3b";
      case "react":
        return "#61dafb";
      default:
        return "#ccc";
    }
  };

  return (
    <span
      className="tag"
      style={{
        backgroundColor: getColor(tagName),
        padding: "3px 8px",
        borderRadius: "5px",
        marginRight: "5px",
        fontWeight: "bold",
        fontSize: "0.75rem",
      }}
    >
      {tagName}
    </span>
  );
};

export default Tag;
