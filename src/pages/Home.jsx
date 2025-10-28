import React from "react";
import { Container, Row, Col, Card, Button, ListGroup } from "react-bootstrap";
import Header from "../components/Header";

export default function HomePage() {
  return (
    <div className="bg-light min-vh-100 d-flex flex-column">
      <Header />

      <Container className="py-4 flex-grow-1">
        <Row className="mb-4">
          <Col>
            <h2 className="fw-bold mb-1 text-dark">Danh bạ cá nhân 📒</h2>
            <div className="text-muted" style={{ fontSize: "0.9rem" }}>
              Quản lý thông tin bạn bè, gia đình, đối tác...
            </div>
          </Col>
          <Col className="text-end d-flex align-items-start justify-content-end">
            <Button variant="primary" className="fw-semibold">
              + Thêm liên hệ
            </Button>
          </Col>
        </Row>

        <Row>
          <Col md={6} lg={4} className="mb-4">
            <Card className="shadow-sm border-0 h-100">
              <Card.Body>
                <Card.Title className="fw-semibold text-dark">
                  Nguyễn Văn A
                </Card.Title>
                <Card.Subtitle className="mb-2 text-muted">
                  Bạn thân
                </Card.Subtitle>

                <ListGroup variant="flush">
                  <ListGroup.Item>
                    📞 0901 234 567
                  </ListGroup.Item>
                  <ListGroup.Item>
                    ✉️ nguyenvana@example.com
                  </ListGroup.Item>
                  <ListGroup.Item>
                    📍 Hà Nội
                  </ListGroup.Item>
                </ListGroup>

                <div className="d-flex gap-2 mt-3">
                  <Button size="sm" variant="outline-primary">
                    Sửa
                  </Button>
                  <Button size="sm" variant="outline-danger">
                    Xoá
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>

          <Col md={6} lg={4} className="mb-4">
            <Card className="shadow-sm border-0 h-100">
              <Card.Body>
                <Card.Title className="fw-semibold text-dark">
                  Trần Thị B
                </Card.Title>
                <Card.Subtitle className="mb-2 text-muted">
                  Khách hàng
                </Card.Subtitle>

                <ListGroup variant="flush">
                  <ListGroup.Item>
                    📞 0987 654 321
                  </ListGroup.Item>
                  <ListGroup.Item>
                    ✉️ tranthib@example.com
                  </ListGroup.Item>
                  <ListGroup.Item>
                    📍 TP.HCM
                  </ListGroup.Item>
                </ListGroup>

                <div className="d-flex gap-2 mt-3">
                  <Button size="sm" variant="outline-primary">
                    Sửa
                  </Button>
                  <Button size="sm" variant="outline-danger">
                    Xoá
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>

          {/* bạn có thể nhân bản thêm Col để có nhiều người hơn */}
        </Row>
      </Container>
    </div>
  );
}
