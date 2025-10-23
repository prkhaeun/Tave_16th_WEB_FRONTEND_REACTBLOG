import React from "react";

interface PostListProps {
  posts: any[];
  onClickItem: (item: any) => void;
  className?: string;
}

export default function PostList({
  posts,
  onClickItem,
  className,
}: PostListProps): React.ReactElement {
  return (
    <div className={`flex flex-col space-y-4 ${className || ""}`}>
      {posts.map((post) => (
        <div
          key={post.id}
          onClick={() => onClickItem(post)}
          className="cursor-pointer p-4 border-3 rounded shadow-sm hover:bg-pink-300 transition duration-150"
        >
          <h2 className="font-bold text-lg mb-1">{post.title}</h2>
          <p className="text-white">{post.content}</p>
        </div>
      ))}
    </div>
  );
}
