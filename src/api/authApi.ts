import axiosInstance from "./axiosInstance";

export const registerUser = async (
  username: string,
  email: string,
  password: string
) => {
  const res = await axiosInstance.post("/auth/register", {
    username,
    email,
    password,
  });
  return res.data;
};

export const loginUser = async (username: string, password: string) => {
  const res = await axiosInstance.post("/auth/login", { username, password });
  const { token, user } = res.data;

  localStorage.setItem("token", token);
  localStorage.setItem("username", user.username);
  return res.data;
};

export const fetchMe = async () => {
  const res = await axiosInstance.get("/auth/me");
  return res.data;
};

export const logoutUser = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("username");
};
