import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://juicehan.shop/api",
  headers: {
    "Content-Type": "application/json",
  },
});

const registerUser = async (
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

function SignUpPage(): React.ReactElement {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSignUp = async () => {
    if (!username || !email || !password) {
      alert("모든 항목을 입력해주세요.");
      return;
    }

    setIsSubmitting(true);
    try {
      await registerUser(username, email, password);
      alert("회원가입 성공! 로그인 페이지로 이동합니다.");
      navigate("/");
    } catch (error: any) {
      console.error("회원가입 실패:", error);
      alert(error.response?.data?.error || "회원가입 실패: 서버 오류");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gray-900 p-4">
      <div className="w-full max-w-md bg-gray-900 p-8 rounded-xl border border-pink-400 shadow-2xl">
        <h1 className="text-3xl font-extrabold text-pink-400 mb-8 text-center border-b border-pink-400 pb-2">
          회원가입
        </h1>

        <div className="space-y-6">
          <input
            type="text"
            placeholder="아이디"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            disabled={isSubmitting}
            className="w-full px-4 py-3 rounded-md bg-gray-900 text-pink-400 placeholder-pink-400 border border-pink-400 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
          />
          <input
            type="email"
            placeholder="이메일"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isSubmitting}
            className="w-full px-4 py-3 rounded-md bg-gray-900 text-pink-400 placeholder-pink-400 border border-pink-400 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
          />
          <input
            type="password"
            placeholder="비밀번호"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={isSubmitting}
            className="w-full px-4 py-3 rounded-md bg-gray-900 text-pink-400 placeholder-pink-400 border border-pink-400 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
          />

          <button
            onClick={handleSignUp}
            disabled={isSubmitting}
            className={`w-full py-3 rounded-md font-bold transition shadow-lg ${
              isSubmitting
                ? "bg-pink-600 opacity-75 cursor-not-allowed"
                : "bg-pink-400 text-gray-900 hover:bg-pink-500"
            }`}
          >
            {isSubmitting ? "처리 중..." : "회원가입"}
          </button>

          <button
            onClick={() => navigate("/")}
            className="w-full text-sm text-gray-400 hover:text-pink-400 transition pt-2"
            disabled={isSubmitting}
          >
            이미 계정이 있으신가요? 로그인
          </button>
        </div>
      </div>
    </div>
  );
}

export default SignUpPage;
