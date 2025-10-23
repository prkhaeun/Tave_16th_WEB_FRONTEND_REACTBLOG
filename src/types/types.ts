export interface Post {
  id: number;
  title: string;
  content: string;
  comments?: Comment[];
}

export interface Comment {
  id: number;
  postId: number;
  content: string;
}

export interface ButtonProps {
  title: string;
  onClick?: () => void;
  className?: string;
}

export interface TextInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export interface PostListProps {
  posts: Post[];
  onClickItem: (item: Post) => void;
  className?: string;
}

export interface CommentListProps {
  comments: Comment[];
}

export interface CommentListItemProps {
  comment: Comment;
}

export interface PostListItemProps {
  post: Post;
  onClick: (post: Post) => void;
}
