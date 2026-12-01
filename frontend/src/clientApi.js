import { GetbaseUrl_Url } from "./Urls";

async function request(endpoint, options = {}) {
  const token = localStorage.getItem("authToken");

  const config = {
    method: options.method || "GET",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
    ...(options.body ? { body: JSON.stringify(options.body) } : {}),
  };

  const response = await fetch(GetbaseUrl_Url(endpoint), config);

  if (response.status === 401) {
    localStorage.removeItem("authToken");
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw { status: response.status, message: data?.message || "Request failed", data };
  }

  return data;
}

const api = {
  get: (endpoint) => request(endpoint),
  post: (endpoint, body) => request(endpoint, { method: "POST", body }),
  put: (endpoint, body) => request(endpoint, { method: "PUT", body }),
  patch: (endpoint, body) => request(endpoint, { method: "PATCH", body }),
  delete: (endpoint) => request(endpoint, { method: "DELETE" }),
};

export default api;