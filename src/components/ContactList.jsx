import React from "react";
import ContactCard from "./ContactCard";

export default function ContactList({ contacts, onViewDetail, onEdit, onDelete }) {
  if (contacts.length === 0) {
    return (
      <div className="col-12 text-center py-5">
        <p className="text-secondary">Không có liên hệ nào</p>
      </div>
    );
  }

  return (
    <>
      {contacts.map((contact) => (
        <ContactCard
          key={contact.id}
          contact={contact}
          onViewDetail={onViewDetail}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </>
  );
}
