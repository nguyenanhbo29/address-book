import React from "react";

export default function ContactsPage() {
  return (
    <div className="bg-light min-vh-100">
      {/* HEADER */}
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
              <span>Ngô Nguyễn Trung Nguyên</span>
            </div>

            <button
              className="btn btn-outline-secondary d-flex align-items-center gap-2 fw-semibold"
              style={{
                fontSize: "0.9rem",
                borderColor: "#cbd5e1",
                color: "#0f172a",
              }}
              type="button"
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

      {/* MAIN CONTENT */}
      <main
        className="px-3 py-4"
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
        }}
      >
        {/* TITLE + ACTION */}
        <div className="d-flex justify-content-between align-items-start flex-wrap mb-3">
          <div>
            <h2
              className="fw-bold mb-1"
              style={{
                color: "#0f172a",
              }}
            >
              Danh bạ của tôi
            </h2>

            <div
              style={{
                fontSize: "0.95rem",
                color: "#64748b",
              }}
            >
              1 liên hệ
            </div>
          </div>

          <button
            className="btn btn-primary d-flex align-items-center gap-2 fw-semibold"
            style={{ borderRadius: "0.5rem" }}
            type="button"
          >
            <span
              className="d-inline-flex align-items-center justify-content-center bg-white text-primary fw-bold rounded"
              style={{
                width: 22,
                height: 22,
                fontSize: "0.8rem",
                lineHeight: 1,
              }}
            >
              +
            </span>
            <span>Thêm liên hệ</span>
          </button>
        </div>

        {/* SEARCH BAR */}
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
            />
          </div>
        </div>

        {/* CONTACT CARD LIST */}
        <div className="row g-4">
          <div className="col-12 col-md-6 col-lg-4">
            <div
              className="card shadow-sm border"
              style={{
                borderColor: "#e5e7eb",
                borderRadius: "8px",
                maxWidth: "420px",
              }}
            >
              <div className="card-body">
                {/* NAME */}
                <h5
                  className="fw-semibold mb-3"
                  style={{
                    color: "#0f172a",
                  }}
                >
                  Ngô Nguyễn Trung Nguyên
                </h5>

                {/* EMAIL */}
                <div
                  className="d-flex align-items-start mb-2"
                  style={{
                    fontSize: "0.95rem",
                    color: "#334155",
                  }}
                >
                  <span className="me-2">✉️</span>
                  <span>admin@crm.com</span>
                </div>

                {/* PHONE */}
                <div
                  className="d-flex align-items-start mb-2"
                  style={{
                    fontSize: "0.95rem",
                    color: "#334155",
                  }}
                >
                  <span className="me-2">📞</span>
                  <span>0378542944</span>
                </div>

                {/* ADDRESS */}
                <div
                  className="d-flex align-items-start mb-3"
                  style={{
                    fontSize: "0.95rem",
                    color: "#334155",
                  }}
                >
                  <span className="me-2">📍</span>
                  <span>số 1</span>
                </div>

                {/* ACTION BUTTONS */}
                <div className="d-flex flex-wrap gap-2">
                  <button
                    className="btn btn-outline-secondary d-flex align-items-center gap-2 fw-semibold"
                    style={{
                      fontSize: "0.9rem",
                      borderColor: "#cbd5e1",
                      color: "#0f172a",
                    }}
                    type="button"
                  >
                    <span role="img" aria-label="eye">
                      👁
                    </span>
                    <span>Chi tiết</span>
                  </button>

                  <button
                    className="btn btn-outline-secondary d-flex align-items-center justify-content-center"
                    style={{
                      width: "40px",
                      height: "40px",
                      fontSize: "0.9rem",
                      borderColor: "#cbd5e1",
                      color: "#0f172a",
                    }}
                    type="button"
                    title="Sửa"
                  >
                    ✏️
                  </button>

                  <button
                    className="btn btn-outline-secondary d-flex align-items-center justify-content-center"
                    style={{
                      width: "40px",
                      height: "40px",
                      fontSize: "0.9rem",
                      borderColor: "#cbd5e1",
                      color: "#0f172a",
                    }}
                    type="button"
                    title="Xoá"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            </div>
          </div>
          

          
        </div>
      </main>
    </div>
  );
}
