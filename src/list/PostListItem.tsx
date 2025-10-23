import React from "react";
import type { PostListItemProps } from "../types/types";

function PostListItem({
  post,
  onClick,
}: PostListItemProps): React.ReactElement {
  return (
    <div
      className="border-b border-gray-200 py-3 cursor-pointer hover:bg-gray-50"
      onClick={() => onClick(post)}
    >
      <h3 className="font-semibold">{post.title}</h3>
      <p className="text-gray-600 text-sm line-clamp-2">{post.content}</p>
    </div>
  );
}

export default PostListItem;
