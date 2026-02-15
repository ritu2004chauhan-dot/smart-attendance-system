/**
 * API Client - Handle all API calls with authentication
 */

const getAuthToken = () => {
  if (typeof window !== "undefined") {
    return localStorage.getItem("token");
  }
  return null;
};

const getHeaders = (isFormData = false) => {
  const headers = {};

  if (!isFormData) {
    headers["Content-Type"] = "application/json";
  }

  const token = getAuthToken();
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  return headers;
};

/**
 * Make an API request
 */
export const apiCall = async (
  url,
  method = "GET",
  data = null,
  isFormData = false
) => {
  try {
    // ensure relative URLs target the Next.js API routes
    let requestUrl = url;
    if (!/^https?:\/\//i.test(url) && !url.startsWith("/api")) {
      // normalize and prefix with /api
      requestUrl = url.startsWith("/") ? `/api${url}` : `/api/${url}`;
    }

    const options = {
      method,
      headers: getHeaders(isFormData),
    };

    if (data && (method === "POST" || method === "PATCH" || method === "PUT")) {
      options.body = isFormData ? data : JSON.stringify(data);
    }

    const response = await fetch(requestUrl, options);
    const result = await response.json();

    // Handle token expiration
    if (response.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("admin");
      if (typeof window !== "undefined") {
        window.location.href = "/login";
      }
    }

    if (!response.ok) {
      throw {
        status: response.status,
        message: result.message || "An error occurred",
        errors: result.errors,
      };
    }

    return result;
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
};

/**
 * GET request
 */
export const get = (url) => apiCall(url, "GET");

/**
 * POST request
 */
export const post = (url, data, isFormData = false) =>
  apiCall(url, "POST", data, isFormData);

/**
 * PATCH request
 */
export const patch = (url, data, isFormData = false) =>
  apiCall(url, "PATCH", data, isFormData);

/**
 * DELETE request
 */
export const del = (url) => apiCall(url, "DELETE");

// Build query string
export const buildQueryString = (params) => {
  const query = new URLSearchParams();
  Object.keys(params).forEach((key) => {
    if (params[key] !== null && params[key] !== undefined && params[key] !== "") {
      query.append(key, params[key]);
    }
  });
  return query.toString();
};
