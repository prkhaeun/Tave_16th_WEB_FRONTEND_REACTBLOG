import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

interface Post {
  id: number;
  title: string;
  content: string;
  author_username: string;
  comments: any[];
  created_at?: string;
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

function CommentList({ comments }: { comments: any[] }) {
  return (
    <div className="border-t border-gray-700 pt-4 mt-4">
      <h3 className="text-xl font-semibold mb-2 text-pink-400">
        댓글 ({comments.length})
      </h3>
      {comments.map((comment, index) => (
        <div
          key={index}
          className="p-3 border-b border-gray-700 text-pink-400 bg-gray-900 rounded-md mb-2"
        >
          <span className="font-bold text-pink-400">user:</span>{" "}
          {comment.text || `댓글 내용 ${index + 1}`}
        </div>
      ))}
    </div>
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
    }
    return config;
  },
  (error) => Promise.reject(error)
);

const fetchPostById = async (id: string | number) => {
  const res = await axiosInstance.get(`/posts/${id}`);
  return res.data.post;
};

const deletePost = async (id: number) => {
  const res = await axiosInstance.delete(`/posts/${id}`);
  return res.data;
};

function PostViewPage(): React.ReactElement {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);

  const currentUsername = localStorage.getItem("username");

  useEffect(() => {
    const loadPost = async () => {
      setLoading(true);
      try {
        if (id) {
          const data = await fetchPostById(id);
          if (!data.comments) data.comments = [];
          setPost(data);
        }
      } catch (error: any) {
        console.error("게시글 조회 실패:", error);
        alert(
          error.response?.data?.error || "게시글을 불러오는 데 실패했습니다."
        );
        setPost(null);
      } finally {
        setLoading(false);
      }
    };
    loadPost();
  }, [id]);

  const handleDelete = async () => {
    if (!post || isDeleting) return;

    if (!window.confirm(`정말로 게시글 [${post.title}]을 삭제하시겠습니까?`)) {
      return;
    }

    setIsDeleting(true);
    try {
      await deletePost(post.id);

      alert("게시글이 삭제되었습니다.");
      navigate("/main");
    } catch (error: any) {
      console.error("게시글 삭제 실패:", error);
      const errorMessage =
        error.response?.data?.error ||
        "게시글 삭제에 실패했습니다. (서버 오류)";

      alert(errorMessage);

      if (error.response?.status === 401) {
        navigate("/");
      }
    } finally {
      setIsDeleting(false);
    }
  };

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900 text-pink-400">
        로딩 중...
      </div>
    );
  if (!post)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900 p-4">
        <div className="text-center text-red-400 bg-gray-800 p-8 rounded-xl border border-pink-400">
          게시글을 찾을 수 없거나 오류가 발생했습니다.
        </div>
      </div>
    );

  const isAuthor = currentUsername === post.author_username;

  return (
    <div className="min-h-screen w-full flex justify-center p-4 bg-gray-900">
      <div className="p-8 w-full max-w-2xl mx-auto bg-gray-900 rounded-xl my-8 border border-pink-400 shadow-xl">
        <h2 className="text-3xl font-extrabold mb-2 text-pink-400 border-b border-pink-400 pb-2">
          {post.title}
        </h2>

        <div className="text-sm text-gray-400 mb-6 flex justify-between">
          <span>
            작성자:{" "}
            <strong className="text-pink-400">{post.author_username}</strong>
          </span>
          <span>
            작성일:{" "}
            {new Date(post.created_at || Date.now()).toLocaleDateString()}
          </span>
        </div>

        <p className="text-pink-400 mb-6 whitespace-pre-wrap leading-relaxed border border-pink-400 p-4 rounded-lg bg-gray-900 min-h-[200px]">
          {post.content}
        </p>

        <div className="flex justify-between border-t border-gray-700 pt-4">
          <Button
            title="목록으로 돌아가기"
            onClick={() => navigate("/main")}
            className="py-2 px-4 rounded-md bg-transparent border border-pink-400 text-pink-400 font-bold hover:bg-pink-400 hover:text-gray-900 transition"
          />

          {isAuthor && (
            <div className="flex space-x-3">
              <Button
                title="수정하기"
                onClick={() => navigate(`/post-edit/${post.id}`)}
                className="py-2 px-4 rounded-md bg-gray-900 text-pink-400 border font-bold hover:bg-pink-600 hover:text-gray-900 transition"
              />
              <Button
                title={isDeleting ? "삭제 중..." : "삭제하기"}
                onClick={handleDelete}
                disabled={isDeleting}
                className="py-2 px-4 rounded-md bg-pink-400 text-gray-900 font-bold hover:bg-pink-700 transition"
              />
            </div>
          )}
        </div>

        {post.comments && post.comments.length > 0 ? (
          <CommentList comments={post.comments} />
        ) : (
          <p className="text-gray-500 mt-4 text-center border-t border-gray-700 pt-4">
            댓글이 없습니다.
          </p>
        )}
      </div>
    </div>
  );
}

export default PostViewPage;
