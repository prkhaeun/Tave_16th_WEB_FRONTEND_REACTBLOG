import React from "react";
import type { TextInputProps } from "../types/types";

function TextInput({
  value,
  onChange,
  placeholder,
  className,
}: TextInputProps): React.ReactElement {
  return (
    <input
      type="text"
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className={`border border-gray-300 rounded-md px-3 py-2 w-full ${
        className || ""
      }`}
    />
  );
}

export default TextInput;
