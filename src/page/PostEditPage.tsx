import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

interface Post {
  id: number;
  title: string;
  content: string;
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
    } else {
      if (config.method !== "get" || !config.url?.includes("login")) {
        console.error("No token found. Redirecting to login.");
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

const fetchPostById = async (id: string | number): Promise<Post> => {
  const res = await axiosInstance.get(`/posts/${id}`);
  return res.data.post;
};

const updatePost = async (id: number, title: string, content: string) => {
  const res = await axiosInstance.put(`/posts/${id}`, { title, content });
  return res.data;
};

function PostEditPage(): React.ReactElement {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [initialLoadError, setInitialLoadError] = useState<string | null>(null);

  const postId = id ? parseInt(id, 10) : null;

  useEffect(() => {
    if (!postId) {
      setInitialLoadError("유효하지 않은 게시글 ID입니다.");
      setLoading(false);
      return;
    }

    const loadInitialData = async () => {
      setLoading(true);
      try {
        const data = await fetchPostById(postId);
        setTitle(data.title);
        setContent(data.content);
      } catch (error: any) {
        console.error("기존 게시글 로드 실패:", error);
        const errorMessage =
          error.response?.data?.error ||
          "게시글을 불러오는 데 실패했습니다. (권한 또는 존재하지 않는 글)";
        setInitialLoadError(errorMessage);

        if (error.response?.status === 401 || error.response?.status === 403) {
          alert(errorMessage);
          navigate("/main");
        }
      } finally {
        setLoading(false);
      }
    };
    loadInitialData();
  }, [postId, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!postId) return;
    if (!title.trim() || !content.trim()) {
      alert("제목과 내용을 모두 입력해주세요.");
      return;
    }

    setIsSubmitting(true);
    try {
      await updatePost(postId, title, content);

      alert("게시글 수정 완료!");
      navigate(`/post/${postId}`);
    } catch (error: any) {
      console.error("게시글 수정 실패:", error);
      const errorMessage =
        error.response?.data?.error || "게시글 수정 중 오류가 발생했습니다.";

      alert(errorMessage);

      if (error.response?.status === 401) {
        navigate("/");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900 text-pink-400">
        기존 게시글 데이터 로딩 중...
      </div>
    );
  }

  if (initialLoadError) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900 p-4">
        <div className="text-center text-red-400 bg-gray-900 p-8 rounded-xl border border-pink-400">
          <h1 className="text-2xl font-bold mb-4">데이터 로드 실패</h1>
          <p>{initialLoadError}</p>
          <Button
            title="메인으로 돌아가기"
            onClick={() => navigate("/main")}
            className="mt-6 py-2 px-4 rounded-md bg-transparent border border-pink-400 text-pink-400 font-semibold hover:bg-pink-400 hover:text-gray-900 transition"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full flex justify-center p-4 bg-gray-900">
      <div className="w-full max-w-xl bg-gray-900 p-8 rounded-xl my-8 border border-pink-400">
        <h1 className="text-3xl font-extrabold text-pink-400 mb-6 border-b border-pink-400 pb-2">
          게시글 수정
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label
              htmlFor="title"
              className="block text-sm font-medium text-pink-400 mb-1"
            >
              제목
            </label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="게시글 제목을 입력하세요"
              required
              className="w-full px-4 py-2 rounded-md bg-gray-900 text-pink-400 placeholder-pink-400 border border-pink-400 focus:outline-none focus:ring-2 focus:ring-pink-400 text-lg"
            />
          </div>

          <div>
            <label
              htmlFor="content"
              className="block text-sm font-medium text-pink-400 mb-1"
            >
              내용
            </label>
            <textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="게시글 내용을 입력하세요"
              required
              rows={10}
              className="w-full px-4 py-2 rounded-md bg-gray-900 text-pink-400 placeholder-pink-400 border border-pink-400 focus:outline-none focus:ring-2 focus:ring-pink-400 resize-none text-base"
            />
          </div>

          <div className="flex justify-between space-x-4 pt-4">
            <Button
              title="취소"
              onClick={() => navigate(`/post/${postId}`)}
              className="flex-1 py-3 rounded-md bg-transparent border border-pink-400 text-pink-400 font-bold hover:bg-pink-400 hover:text-gray-900 transition"
            />
            <Button
              title={isSubmitting ? "수정 중..." : "수정하기"}
              disabled={isSubmitting}
              className="flex-1 py-3 rounded-md bg-pink-400 text-gray-900 font-bold hover:bg-pink-500 transition shadow-lg"
            />
          </div>
        </form>
      </div>
    </div>
  );
}

export default PostEditPage;
