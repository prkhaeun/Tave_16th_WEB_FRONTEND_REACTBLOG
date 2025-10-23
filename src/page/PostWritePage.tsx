import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

interface MockTextInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}
function TextInput({
  value,
  onChange,
  placeholder,
  className,
}: MockTextInputProps): React.ReactElement {
  return (
    <input
      type="text"
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className={`px-4 py-3 text-base ${className || ""}`}
    />
  );
}

interface MockButtonProps {
  title: string;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
}
function Button({
  title,
  onClick,
  className,
  disabled = false,
}: MockButtonProps): React.ReactElement {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`text-center transition duration-200 ${className || ""} ${
        disabled ? "opacity-50 cursor-not-allowed" : ""
      }`}
    >
      {title}
    </button>
  );
}

import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://juicehan.shop/api",
  headers: {
    "Content-Type": "application/json",
  },
});

axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

const createPost = async (title: string, content: string) => {
  const res = await axiosInstance.post("/posts", { title, content });
  return res.data;
};

function PostWritePage(): React.ReactElement {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [isPosting, setIsPosting] = useState(false);

  const handleSubmit = async () => {
    if (isPosting) return;

    if (!title || !content) {
      alert("제목과 내용을 모두 입력해주세요!");
      return;
    }

    setIsPosting(true);
    try {
      await createPost(title, content);

      alert("글 등록 완료!");

      navigate("/main");
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.error || "글 등록에 실패했습니다. (서버 오류)";
      alert(errorMessage);

      if (error.response?.status === 401) {
        navigate("/");
      }
    } finally {
      setIsPosting(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gray-900 p-4">
      <div className="flex flex-col space-y-6 w-full max-w-2xl p-8 bg-gray-900 rounded-2xl shadow-2xl">
        <h1 className="text-3xl font-bold text-center text-pink-400">
          새 글 작성
        </h1>

        <TextInput
          value={title}
          onChange={setTitle}
          placeholder="제목을 입력하세요"
          className="w-full p-4 
                     bg-gray-900 text-pink-400 placeholder-pink-400 
                     border border-pink-400 rounded-xl 
                     focus:outline-none focus:ring-2 focus:ring-pink-400 
                     transition duration-200"
        />

        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="내용을 입력하세요"
          className="w-full h-64 resize-none p-4 
                     bg-gray-900 text-pink-400 placeholder-pink-400 
                     border border-pink-400 rounded-xl 
                     focus:outline-none focus:ring-2 focus:ring-pink-400 
                     transition duration-200"
        />

        <Button
          title={isPosting ? "등록 중..." : "등록하기"}
          onClick={handleSubmit}
          disabled={isPosting}
          className={`w-full py-3 rounded-xl font-bold transition ${
            isPosting
              ? "bg-gray-600 text-gray-400 cursor-not-allowed"
              : "bg-pink-400 text-gray-900 hover:bg-pink-500 shadow-lg"
          }`}
        />
      </div>
    </div>
  );
}

export default PostWritePage;
