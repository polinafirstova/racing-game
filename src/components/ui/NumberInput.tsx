import type { ClipboardEvent, InputHTMLAttributes, KeyboardEvent } from "react";
import Input from "./Input";

interface NumberInputProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type"
> {
  label: string;
  error?: string;
}

export default function NumberInput({
  onChange,
  onKeyDown,
  onPaste,
  ...rest
}: NumberInputProps) {
  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    const allowedKeys = [
      "Backspace",
      "Delete",
      "Tab",
      "Escape",
      "Enter",
      "ArrowLeft",
      "ArrowRight",
      "Home",
      "End",
    ];
    if (allowedKeys.includes(e.key)) {
      onKeyDown?.(e);
      return;
    }
    if (!/^\d$/.test(e.key)) {
      e.preventDefault();
    }
    onKeyDown?.(e);
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData("text");
    if (!/^\d+$/.test(pasted)) {
      e.preventDefault();
    }
    onPaste?.(e);
  };

  return (
    <Input
      {...rest}
      type="number"
      onChange={onChange}
      onKeyDown={handleKeyDown}
      onPaste={handlePaste}
    />
  );
}
