import axiosInstance from "./axiosInstance";

export const fetchPosts = async () => {
  const res = await axiosInstance.get("/posts");
  return res.data.posts;
};

export const fetchPostById = async (id: string | number) => {
  const res = await axiosInstance.get(`/posts/${id}`);
  return res.data.post;
};

export const createPost = async (title: string, content: string) => {
  const res = await axiosInstance.post("/posts", { title, content });
  return res.data;
};

export const updatePost = async (
  id: number,
  title: string,
  content: string
) => {
  const res = await axiosInstance.put(`/posts/${id}`, { title, content });
  return res.data;
};

export const deletePost = async (id: number) => {
  const res = await axiosInstance.delete(`/posts/${id}`);
  return res.data;
};
