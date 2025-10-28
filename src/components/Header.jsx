import React from "react";
import { Container } from "react-bootstrap";

export default function Header() {
  return (
    <header className="bg-primary text-white py-3 shadow-sm">
      <Container className="d-flex align-items-center justify-content-between">
        <div className="app-brand fs-5">Address Book</div>

        <div style={{ fontSize: "0.9rem", opacity: 0.9 }}>
          <span>Xin chào, User</span>
        </div>
      </Container>
    </header>
  );
}
