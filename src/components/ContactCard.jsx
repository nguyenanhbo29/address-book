import React from "react";

export default function ContactCard({ contact, onViewDetail, onEdit, onDelete }) {
  return (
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
            {contact.name}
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
            <span>{contact.email}</span>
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
            <span>{contact.phone}</span>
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
            <span>{contact.address}</span>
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
              onClick={() => onViewDetail(contact)}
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
              onClick={() => onEdit(contact)}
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
              onClick={() => onDelete(contact.id)}
            >
              🗑️
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
