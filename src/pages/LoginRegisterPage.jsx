import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { userAPI } from "../services/api";

export default function LoginRegisterPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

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

          {/* Error Message */}
          {error && (
            <div className="alert alert-danger" role="alert" style={{ fontSize: "0.9rem" }}>
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit}>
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
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required={!isLogin}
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
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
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
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                required
              />
            </div>

            <div className="d-grid mb-3">
              <button type="submit" className="btn btn-primary fw-semibold">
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
                  onClick={() => {
                    setIsLogin(false);
                    setError("");
                    setFormData({ name: "", email: "", password: "" });
                  }}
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
                  onClick={() => {
                    setIsLogin(true);
                    setError("");
                    setFormData({ name: "", email: "", password: "" });
                  }}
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

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    try {
      if (isLogin) {
        const users = await userAPI.login(formData.email, formData.password);

        if (users.length > 0) {
          localStorage.setItem("currentUser", JSON.stringify(users[0]));
          navigate("/contacts");
        } else {
          setError("Email hoặc mật khẩu không đúng");
        }
      } else {
        const existingUsers = await userAPI.checkEmailExists(formData.email);
        
        if (existingUsers.length > 0) {
          setError("Email đã được sử dụng");
          return;
        }

        const newUser = {
          name: formData.name,
          email: formData.email,
          password: formData.password
        };

        const createdUser = await userAPI.register(newUser);
        localStorage.setItem("currentUser", JSON.stringify(createdUser));
        
        navigate("/contacts");
      }
    } catch (err) {
      setError("Đã xảy ra lỗi. Vui lòng thử lại.");
    }
  }
}
