import { AuthProvider } from "react-admin";
import axios from "axios";

interface LoginParams {
  username: string;
  password: string;
}

interface CheckParamsErr {
  status: number;
}

export const authProvider: AuthProvider = {
  login: async ({ username, password }: LoginParams) => {
    try {
      const response = await axios.post(
        "http://localhost:8080/api/login",
        {
          email: username,
          password: password,
        },
        {
          headers: { "Content-Type": "application/json" },
        },
      );

      // Backend may return the token under various keys.
      // example5 returns the token inside `message` as a plain string.
      const token =
        response.data["jwt-token"] ||
        response.data.token ||
        response.data.accessToken ||
        response.data.message;

      if (!token) {
        // Log response for easier debugging
        // (will appear in browser console when login attempted via UI)
        // eslint-disable-next-line no-console
        console.error("Login response did not include token:", response.data);
        return Promise.reject(new Error("Không nhận được token"));
      }

      localStorage.setItem("jwt-token", token);
      localStorage.setItem("username", username);

      return Promise.resolve();
    } catch {
      return Promise.reject(
        new Error("Sai tài khoản hoặc mật khẩu. Vui lòng thử lại."), // ✅ thêm dấu phẩy ở đây
      );
    }
  },

  logout: () => {
    localStorage.removeItem("jwt-token");
    localStorage.removeItem("username");
    return Promise.resolve();
  },

  checkError: ({ status }: CheckParamsErr) => {
    if (status === 401 || status === 403) {
      localStorage.removeItem("jwt-token");
      localStorage.removeItem("username");
      return Promise.reject();
    }
    return Promise.resolve();
  },

  checkAuth: () => {
    return localStorage.getItem("jwt-token")
      ? Promise.resolve()
      : Promise.reject();
  },

  getPermissions: () => Promise.resolve(),
};
