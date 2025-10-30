import React from "react";

export default function SearchBar({ value, onChange }) {
  return (
    <div className="mb-4" style={{ maxWidth: "600px" }}>
      <div className="input-group">
        <span
          className="input-group-text bg-white border"
          style={{
            borderColor: "#cbd5e1",
            color: "#64748b",
            fontSize: "0.9rem",
          }}
        >
          🔍
        </span>
        <input
          type="text"
          className="form-control border"
          style={{
            borderColor: "#cbd5e1",
            fontSize: "0.95rem",
          }}
          placeholder="Tìm kiếm theo tên, email hoặc số điện thoại..."
          aria-label="Tìm kiếm"
          value={value}
          onChange={onChange}
        />
      </div>
    </div>
  );
}
