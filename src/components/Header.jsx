import React from "react";

export default function Header({ userName, onLogout }) {
  return (
    <header
      className="bg-white border-bottom"
      style={{ borderColor: "#e5e7eb" }}
    >
      <div
        className="d-flex align-items-center justify-content-between px-3 py-2"
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
        }}
      >
        {/* LEFT: APP NAME */}
        <div className="d-flex align-items-center gap-2">
          <div
            className="d-flex align-items-center justify-content-center rounded border bg-white"
            style={{
              width: 32,
              height: 32,
              fontSize: "16px",
              borderColor: "#cbd5e1",
            }}
          >
            📘
          </div>
          <div
            className="fw-semibold"
            style={{
              fontSize: "0.95rem",
              color: "#0f172a",
            }}
          >
            Quản lý Danh bạ
          </div>
        </div>

        {/* RIGHT: USER + LOGOUT */}
        <div className="d-flex align-items-center gap-3">
          <div
            className="d-flex align-items-center gap-2 px-3 py-2 rounded border bg-white"
            style={{
              fontSize: "0.9rem",
              color: "#0f172a",
              borderColor: "#cbd5e1",
            }}
          >
            <span role="img" aria-label="user">
              👤
            </span>
            <span>{userName}</span>
          </div>

          <button
            className="btn btn-outline-secondary d-flex align-items-center gap-2 fw-semibold"
            style={{
              fontSize: "0.9rem",
              borderColor: "#cbd5e1",
              color: "#0f172a",
            }}
            type="button"
            onClick={onLogout}
          >
            <span
              className="d-inline-flex align-items-center justify-content-center border rounded bg-white"
              style={{
                width: 20,
                height: 20,
                fontSize: "0.75rem",
                lineHeight: 1,
              }}
            >
              ↪
            </span>
            <span>Đăng xuất</span>
          </button>
        </div>
      </div>
    </header>
  );
}
