import { useState, useEffect } from "react";
import { contactAPI } from "../services/api";

export function useContacts(userId) {
  const [contacts, setContacts] = useState([]);
  const [filteredContacts, setFilteredContacts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (userId) {
      loadContacts();
    }
  }, [userId]);

  useEffect(() => {
    if (searchQuery.trim() === "") {
      setFilteredContacts(contacts);
    } else {
      const query = searchQuery.toLowerCase();
      const filtered = contacts.filter(
        (contact) =>
          contact.name.toLowerCase().includes(query) ||
          contact.email.toLowerCase().includes(query) ||
          contact.phone.toLowerCase().includes(query)
      );
      setFilteredContacts(filtered);
    }
  }, [searchQuery, contacts]);

  const loadContacts = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await contactAPI.getByUserId(userId);
      setContacts(data);
      setFilteredContacts(data);
    } catch (err) {
      setError("Lỗi khi tải danh bạ");
      console.error("Lỗi khi tải danh bạ:", err);
    } finally {
      setLoading(false);
    }
  };

  const createContact = async (contactData) => {
    try {
      setLoading(true);
      setError(null);
      await contactAPI.create({ userId, ...contactData });
      await loadContacts();
    } catch (err) {
      setError("Lỗi khi thêm liên hệ");
      console.error("Lỗi khi thêm liên hệ:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateContact = async (id, contactData) => {
    try {
      setLoading(true);
      setError(null);
      await contactAPI.update(id, { userId, ...contactData });
      await loadContacts();
    } catch (err) {
      setError("Lỗi khi cập nhật liên hệ");
      console.error("Lỗi khi cập nhật liên hệ:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteContact = async (id) => {
    try {
      setLoading(true);
      setError(null);
      await contactAPI.delete(id);
      await loadContacts();
    } catch (err) {
      setError("Lỗi khi xóa liên hệ");
      console.error("Lỗi khi xóa liên hệ:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    contacts,
    filteredContacts,
    searchQuery,
    setSearchQuery,
    loading,
    error,
    createContact,
    updateContact,
    deleteContact,
    refreshContacts: loadContacts,
  };
}
