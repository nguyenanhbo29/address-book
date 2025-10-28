import React, { useState } from "react";

export default function LoginRegisterPage() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="d-flex align-items-center justify-content-center min-vh-100 bg-light">
      <div className="card shadow-sm border" style={{ maxWidth: "520px", width: "100%" }}>
        <div className="card-body p-4">
          {/* Avatar */}
          <div className="d-flex justify-content-center mb-3">
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: "9999px",
                backgroundColor: "#eef4ff",
                border: "1px solid #c7d2fe",
                color: "#1e40af",
                fontSize: 22,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              👤
            </div>
          </div>

          {/* Title + Desc */}
          <h2 className="text-center fw-bold mb-2">
            {isLogin ? "Đăng nhập" : "Đăng ký"}
          </h2>
          <p className="text-center mb-4 text-secondary" style={{ fontSize: "0.95rem" }}>
            {isLogin
              ? "Nhập email và mật khẩu để đăng nhập"
              : "Tạo tài khoản mới để bắt đầu"}
          </p>

          {/* Form */}
          <form>
            {!isLogin && (
              <div className="mb-3">
                <label htmlFor="name" className="form-label fw-semibold">
                  Tên
                </label>
                <input
                  type="text"
                  id="name"
                  className="form-control"
                  placeholder="Nguyễn Văn A"
                />
              </div>
            )}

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
                {isLogin ? "Đăng nhập" : "Đăng ký"}
              </button>
            </div>
          </form>

          {/* Footer link */}
          <div className="text-center" style={{ fontSize: "0.9rem", color: "#475569" }}>
            {isLogin ? (
              <>
                Chưa có tài khoản?{" "}
                <button
                  type="button"
                  className="btn btn-link p-0 align-baseline fw-semibold"
                  style={{ fontSize: "0.9rem", textDecoration: "none" }}
                  onClick={() => setIsLogin(false)}
                >
                  Đăng ký ngay
                </button>
              </>
            ) : (
              <>
                Đã có tài khoản?{" "}
                <button
                  type="button"
                  className="btn btn-link p-0 align-baseline fw-semibold"
                  style={{ fontSize: "0.9rem", textDecoration: "none" }}
                  onClick={() => setIsLogin(true)}
                >
                  Đăng nhập
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
