import React from "react";
import type { ButtonProps } from "../types/types";

function Button({
  title,
  onClick,
  className,
}: ButtonProps): React.ReactElement {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-md bg-gray-900 text-white hover:bg-gray-700 ${
        className || ""
      }`}
    >
      {title}
    </button>
  );
}

export default Button;
