const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

export const apiClient = {
  async getColors(family, search, page = 1, limit = 50) {
    const params = new URLSearchParams();
    if (family) params.append('family', family);
    if (search) params.append('search', search);
    params.append('page', page);
    params.append('limit', limit);

    const res = await fetch(`${API_BASE}/colors?${params}`);
    return res.json();
  },

  async getRandomColors(limit = 5) {
    const res = await fetch(`${API_BASE}/colors/random/pick?limit=${limit}`);
    return res.json();
  },

  async getColorFamilies() {
    const res = await fetch(`${API_BASE}/colors/families`);
    return res.json();
  },

  async getProducts(filters = {}) {
    const params = new URLSearchParams(filters);
    const res = await fetch(`${API_BASE}/products?${params}`);
    return res.json();
  },

  async getProduct(id) {
    const res = await fetch(`${API_BASE}/products/${id}`);
    return res.json();
  },

  async createPaymentIntent(amount, orderId) {
    const res = await fetch(`${API_BASE}/checkout/create-payment-intent`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${localStorage.getItem('accessToken')}`,
      },
      body: JSON.stringify({ amount, orderId }),
    });
    return res.json();
  },
};
