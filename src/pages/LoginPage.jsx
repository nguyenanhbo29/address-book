import React from "react";

export default function LoginPage() {
  return (
    <div
      className="d-flex align-items-center justify-content-center min-vh-100 bg-light"
    >
      <div
        className="card shadow-sm border"
        style={{ maxWidth: "520px", width: "100%" }}
      >
        <div className="card-body p-4">
          <div className="d-flex justify-content-center mb-3">
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: "9999px",
                backgroundColor: "#eef4ff",
                border: "1px solid #000105ff",
                color: "#1e40af",
                fontSize: 22,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span role="img" aria-label="user">
                👤
              </span>
            </div>
          </div>

          <h2 className="text-center fw-bold mb-2" style={{ color: "#0f172a" }}>
            Đăng nhập
          </h2>
          <p
            className="text-center mb-4"
            style={{ color: "#64748b", fontSize: "0.95rem" }}
          >
            Nhập email và mật khẩu để đăng nhập
          </p>

          <form>
            <div className="mb-3">
              <label htmlFor="email" className="form-label fw-semibold">
                Email
              </label>
              <input
                type="email"
                id="email"
                className="form-control"
                placeholder="email@example.com"
              />
            </div>

            <div className="mb-3">
              <label htmlFor="password" className="form-label fw-semibold">
                Mật khẩu
              </label>
              <input
                type="password"
                id="password"
                className="form-control"
              />
            </div>

            <div className="d-grid mb-3">
              <button type="button" className="btn btn-primary fw-semibold">
                Đăng nhập
              </button>
            </div>
          </form>

          <div
            className="text-center"
            style={{ fontSize: "0.9rem", color: "#475569" }}
          >
            Chưa có tài khoản?{" "}
            <button
              type="button"
              className="btn btn-link p-0 align-baseline fw-semibold"
              style={{ fontSize: "0.9rem", textDecoration: "none" }}
            >
              Đăng ký ngay
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
