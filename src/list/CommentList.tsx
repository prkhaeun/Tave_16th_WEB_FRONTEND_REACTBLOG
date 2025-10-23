import React from "react";
import type { CommentListProps } from "../types/types";
import CommentListItem from "./CommentListItem";

function CommentList({ comments }: CommentListProps): React.ReactElement {
  return (
    <div className="mt-4 space-y-2">
      {comments.map((c) => (
        <CommentListItem key={c.id} comment={c} />
      ))}
    </div>
  );
}

export default CommentList;
