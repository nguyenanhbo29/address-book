import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import SearchBar from "../components/SearchBar";
import ContactList from "../components/ContactList";
import ContactFormModal from "../components/ContactFormModal";
import ContactDetailModal from "../components/ContactDetailModal";
import { useContacts } from "../hooks/useContacts";

export default function ContactsPage() {
  const [currentUser, setCurrentUser] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState("add");
  const [selectedContact, setSelectedContact] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: ""
  });
  const [showDetailModal, setShowDetailModal] = useState(false);
  const navigate = useNavigate();

  const {
    filteredContacts,
    searchQuery,
    setSearchQuery,
    createContact,
    updateContact,
    deleteContact,
  } = useContacts(currentUser?.id);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("currentUser"));
    if (!user) {
      navigate("/");
      return;
    }
    setCurrentUser(user);
  }, [navigate]);

  function handleLogout() {
    localStorage.removeItem("currentUser");
    navigate("/");
  }

  function openAddModal() {
    setModalMode("add");
    setFormData({ name: "", email: "", phone: "", address: "" });
    setShowModal(true);
  }

  function openEditModal(contact) {
    setModalMode("edit");
    setSelectedContact(contact);
    setFormData({
      name: contact.name,
      email: contact.email,
      phone: contact.phone,
      address: contact.address
    });
    setShowModal(true);
  }

  function openDetailModal(contact) {
    setSelectedContact(contact);
    setShowDetailModal(true);
  }

  function closeModal() {
    setShowModal(false);
    setSelectedContact(null);
    setFormData({ name: "", email: "", phone: "", address: "" });
  }

  function closeDetailModal() {
    setShowDetailModal(false);
    setSelectedContact(null);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    
    try {
      if (modalMode === "add") {
        await createContact(formData);
      } else {
        await updateContact(selectedContact.id, formData);
      }
      closeModal();
    } catch (err) {
      console.error("Lỗi khi lưu liên hệ:", err);
    }
  }

  async function handleDelete(contactId) {
    if (window.confirm("Bạn có chắc chắn muốn xóa liên hệ này?")) {
      try {
        await deleteContact(contactId);
      } catch (err) {
        console.error("Lỗi khi xóa liên hệ:", err);
      }
    }
  }

  return (
    <div className="bg-light min-vh-100">
      <Header userName={currentUser?.name} onLogout={handleLogout} />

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
              {filteredContacts.length} liên hệ
            </div>
          </div>

          <button
            className="btn btn-primary d-flex align-items-center gap-2 fw-semibold"
            style={{ borderRadius: "0.5rem" }}
            type="button"
            onClick={openAddModal}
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

        <SearchBar
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        {/* CONTACT CARD LIST */}
        <div className="row g-4">
          <ContactList
            contacts={filteredContacts}
            onViewDetail={openDetailModal}
            onEdit={openEditModal}
            onDelete={handleDelete}
          />
        </div>
      </main>

      <ContactFormModal
        show={showModal}
        mode={modalMode}
        formData={formData}
        onFormChange={setFormData}
        onSubmit={handleSubmit}
        onClose={closeModal}
      />

      <ContactDetailModal
        show={showDetailModal}
        contact={selectedContact}
        onClose={closeDetailModal}
      />
    </div>
  );
}
