import React from "react";

export default function ContactDetailModal({ show, contact, onClose }) {
  if (!show || !contact) return null;

  return (
    <div
      className="modal show d-block"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
      onClick={onClose}
    >
      <div
        className="modal-dialog modal-dialog-centered"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Chi tiết liên hệ</h5>
            <button
              type="button"
              className="btn-close"
              onClick={onClose}
            ></button>
          </div>
          <div className="modal-body">
            <div className="mb-3">
              <label className="form-label fw-semibold text-secondary">Tên</label>
              <p className="fs-5">{contact.name}</p>
            </div>
            <div className="mb-3">
              <label className="form-label fw-semibold text-secondary">Email</label>
              <p className="fs-5">{contact.email}</p>
            </div>
            <div className="mb-3">
              <label className="form-label fw-semibold text-secondary">Số điện thoại</label>
              <p className="fs-5">{contact.phone}</p>
            </div>
            <div className="mb-3">
              <label className="form-label fw-semibold text-secondary">Địa chỉ</label>
              <p className="fs-5">{contact.address}</p>
            </div>
          </div>
          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
            >
              Đóng
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
