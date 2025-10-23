import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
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

const fetchPosts = async () => {
  const res = await axiosInstance.get("/posts");
  return res.data.posts;
};

interface MockButtonProps {
  title: string;
  onClick?: () => void;
  className?: string;
}
function Button({
  title,
  onClick,
  className,
}: MockButtonProps): React.ReactElement {
  return (
    <button
      onClick={onClick}
      className={`text-center transition duration-200 ${className || ""}`}
    >
      {title}
    </button>
  );
}

interface PostItem {
  id: number;
  title: string;
  content: string;
}
interface MockPostListProps {
  posts: PostItem[];
  onClickItem: (item: PostItem) => void;
  className?: string;
}
function PostList({
  posts,
  onClickItem,
  className,
}: MockPostListProps): React.ReactElement {
  return (
    <div className={`flex flex-col space-y-4 ${className || ""}`}>
      {posts.map((post) => (
        <div
          key={post.id}
          onClick={() => onClickItem(post)}
          className="cursor-pointer p-4 rounded-xl bg-gray-900 shadow-md border border-pink-400 hover:bg-pink-200 transition duration-150"
        >
          <h2 className="font-bold text-lg mb-1 text-pink-400">{post.title}</h2>
          <p className="text-gray-300 text-sm line-clamp-2">{post.content}</p>
        </div>
      ))}
    </div>
  );
}

function MainPage() {
  const navigate = useNavigate();
  const [posts, setPosts] = useState<PostItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPosts = async () => {
      setLoading(true);
      try {
        const data = await fetchPosts();
        setPosts(data);
      } catch (error: any) {
        console.error("Failed to fetch posts:", error);

        const errorMessage =
          error.response?.data?.error || "글 목록을 불러오는 데 실패했습니다.";

        if (error.response?.status === 401) {
          alert("인증이 만료되었거나 유효하지 않습니다. 다시 로그인해주세요.");
          navigate("/");
        } else {
          alert(errorMessage);
        }

        setPosts([]);
      } finally {
        setLoading(false);
      }
    };
    loadPosts();
  }, [navigate]);

  return (
    <div className="min-h-screen w-full bg-gray-900 flex flex-col items-center p-4">
      <div className="w-full max-w-2xl space-y-6 pt-8">
        <h1 className="text-4xl font-extrabold text-center text-pink-400">
          React Blog
        </h1>

        <Button
          title="글 작성하기"
          onClick={() => navigate("/post-write")}
          className="w-full py-3 rounded-xl bg-pink-400 text-gray-900 font-bold hover:bg-pink-500 transition shadow-lg"
        />

        {loading ? (
          <div className="text-pink-400 text-center p-8">로딩 중...</div>
        ) : posts.length > 0 ? (
          <PostList
            posts={posts}
            onClickItem={(item) => navigate(`/post/${item.id}`)}
            className="space-y-4"
          />
        ) : (
          <div className="text-gray-400 text-center p-8 border border-dashed border-pink-600 rounded-xl">
            작성된 게시글이 없습니다. 첫 글을 작성해보세요!
          </div>
        )}
      </div>
    </div>
  );
}

export default MainPage;
