import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../api/authApi";

function LoginPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      await loginUser(username, password);
      alert("로그인 성공!");
      navigate("/main");
    } catch (error: any) {
      alert(error.response?.data?.error || "로그인 실패");
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gray-900">
      <div className="flex flex-col items-center space-y-6 w-80">
        <h1 className="text-4xl font-bold mb-4 text-pink-400">React Blog</h1>

        <input
          type="text"
          placeholder="아이디"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full px-4 py-2 rounded-md bg-gray-800 text-pink-400 placeholder-pink-400 border border-pink-400 focus:outline-none focus:ring-2 focus:ring-pink-400"
        />
        <input
          type="password"
          placeholder="비밀번호"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full px-4 py-2 rounded-md bg-gray-800 text-pink-400 placeholder-pink-400 border border-pink-400 focus:outline-none focus:ring-2 focus:ring-pink-400"
        />
        <button
          onClick={handleLogin}
          className="w-full py-2 rounded-md bg-pink-400 text-[#1a1a1a] font-bold hover:bg-pink-500 transition"
        >
          로그인
        </button>
        <button
          onClick={() => navigate("/signup")}
          className="w-full py-2 rounded-md bg-transparent border border-pink-400 text-pink-400 hover:bg-pink-400 hover:text-[#1a1a1a] transition"
        >
          회원가입
        </button>
      </div>
    </div>
  );
}

export default LoginPage;
