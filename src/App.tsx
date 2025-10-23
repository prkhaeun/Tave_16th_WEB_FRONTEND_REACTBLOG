import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MainPage from "./page/MainPage";
import PostWritePage from "./page/PostWritePage";
import PostViewPage from "./page/PostViewPage";
import LoginPage from "./page/LoginPage";
import SignUpPage from "./page/SignUpPage";
import PostEditPage from "./page/PostEditPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/main" element={<MainPage />} />
        <Route path="/post-write" element={<PostWritePage />} />
        <Route path="/post/:id" element={<PostViewPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/post-edit/:id" element={<PostEditPage />} />
      </Routes>
    </Router>
  );
}

export default App;
