import type { RefObject, SyntheticEvent } from "react";
import Button from "../Button";

type TodoFormProps = {
  value: string;
  error: string;
  inputRef: RefObject<HTMLInputElement | null>;
  onChange: (value: string) => void;
  onSubmit: (event: SyntheticEvent<HTMLFormElement>) => void;
};

export default function TodoForm({
  value,
  error,
  inputRef,
  onChange,
  onSubmit,
}: TodoFormProps) {
  return (
    <form className="todo-form" onSubmit={onSubmit}>
      <input
        ref={inputRef}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Nhập công việc cần làm..."
      />
      <Button type="submit">Thêm</Button>
      {error && <p className="error">{error}</p>}
    </form>
  );
}
