/**
 * ============================================================================
 * Remote API Client Scaffold (Sẵn sàng kết nối Backend Java Spring Boot - P2.1)
 * ============================================================================
 * Nếu chưa cấu hình VITE_API_BASE_URL, toàn bộ services sẽ dùng Local Content Engine
 * với hợp đồng Promise async/await đồng nhất.
 */

const AUTH_TOKEN_KEY = 'nihongo_auth_jwt_v1';

const getApiBaseUrl = () => {
  const raw =
    (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_BASE_URL) ||
    '';
  return String(raw).trim().replace(/\/+$/, '');
};

export const isRemoteBackendEnabled = () => Boolean(getApiBaseUrl());

export const getAuthToken = () => {
  if (typeof localStorage === 'undefined') return null;
  try {
    return localStorage.getItem(AUTH_TOKEN_KEY);
  } catch {
    return null;
  }
};

export const setAuthToken = (token) => {
  if (typeof localStorage === 'undefined') return;
  try {
    if (token) {
      localStorage.setItem(AUTH_TOKEN_KEY, token);
    } else {
      localStorage.removeItem(AUTH_TOKEN_KEY);
    }
  } catch {
    // Bỏ qua nếu môi trường chặn storage
  }
};

export const clearAuthToken = () => setAuthToken(null);

/**
 * Gửi HTTP JSON request tới Spring Boot Backend API
 * @param {string} endpoint VD: '/api/v1/progress/sync'
 * @param {Object} [options] { method, body, headers, signal }
 */
export async function apiRequest(endpoint, options = {}) {
  const baseUrl = getApiBaseUrl();
  if (!baseUrl) {
    const err = new Error('Backend API URL chưa được cấu hình (Offline-First Mode).');
    err.code = 'NO_BACKEND_CONFIGURED';
    throw err;
  }

  const normalizedEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  const token = getAuthToken();
  if (token && !headers.Authorization) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${baseUrl}${normalizedEndpoint}`, {
    method: options.method || 'GET',
    headers,
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
    signal: options.signal,
  });

  if (!response.ok) {
    let errorMessage = `HTTP ${response.status}`;
    try {
      const errorBody = await response.json();
      if (errorBody?.message) {
        errorMessage = errorBody.message;
      }
    } catch {
      // Giữ thông báo HTTP status mặc định
    }
    const err = new Error(errorMessage);
    err.status = response.status;
    throw err;
  }

  if (response.status === 204) {
    return null;
  }
  return response.json();
}
