const API_URL = "http://localhost:5000";

// User API
export const userAPI = {
  login: async (email, password) => {
    const response = await fetch(`${API_URL}/users?email=${email}&password=${password}`);
    return response.json();
  },

  register: async (userData) => {
    const response = await fetch(`${API_URL}/users`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(userData)
    });
    return response.json();
  },

  checkEmailExists: async (email) => {
    const response = await fetch(`${API_URL}/users?email=${email}`);
    return response.json();
  }
};

// Contact API
export const contactAPI = {
  getByUserId: async (userId) => {
    const response = await fetch(`${API_URL}/contacts?userId=${userId}`);
    return response.json();
  },

  create: async (contactData) => {
    const response = await fetch(`${API_URL}/contacts`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(contactData)
    });
    return response.json();
  },

  update: async (id, contactData) => {
    const response = await fetch(`${API_URL}/contacts/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(contactData)
    });
    return response.json();
  },

  delete: async (id) => {
    const response = await fetch(`${API_URL}/contacts/${id}`, {
      method: "DELETE"
    });
    return response.json();
  }
};
