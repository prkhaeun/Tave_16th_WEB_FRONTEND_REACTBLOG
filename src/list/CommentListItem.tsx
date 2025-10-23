import React from "react";
import type { CommentListItemProps } from "../types/types";

function CommentListItem({
  comment,
}: CommentListItemProps): React.ReactElement {
  return (
    <div className="border-b border-gray-200 py-2">
      <p className="text-gray-700">{comment.content}</p>
    </div>
  );
}

export default CommentListItem;
