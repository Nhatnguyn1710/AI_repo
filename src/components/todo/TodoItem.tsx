import { useState, type KeyboardEvent } from "react";
import Button from "../Button";
import type { Todo } from "../../utils/todo";

type TodoItemProps = {
  todo: Todo;
  onToggle: (todoId: number) => void;
  onDelete: (todoId: number) => void;
  onSave: (todoId: number, nextText: string) => void;
};

export default function TodoItem({
  todo,
  onToggle,
  onDelete,
  onSave,
}: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);

  const startEdit = () => {
    setDraft(todo.text);
    setIsEditing(true);
  };

  const cancelEdit = () => {
    setDraft(todo.text);
    setIsEditing(false);
  };

  const saveEdit = () => {
    const nextText = draft.trim();
    if (!nextText) return;
    onSave(todo.id, nextText);
    setIsEditing(false);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") saveEdit();
    if (event.key === "Escape") cancelEdit();
  };

  return (
    <li className="todo-item">
      <div className="left">
        <input
          type="checkbox"
          checked={todo.done}
          onChange={() => onToggle(todo.id)}
        />
        {isEditing ? (
          <input
            className="edit-input"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
          />
        ) : (
          <span className={todo.done ? "done" : ""}>{todo.text}</span>
        )}
      </div>

      <div className="actions">
        {isEditing ? (
          <>
            <Button type="button" variant="subtle" onClick={saveEdit}>
              Lưu
            </Button>
            <Button type="button" variant="subtle" onClick={cancelEdit}>
              Hủy
            </Button>
          </>
        ) : (
          <>
            <Button type="button" variant="subtle" onClick={startEdit}>
              Sửa
            </Button>
            <Button type="button" variant="danger" onClick={() => onDelete(todo.id)}>
              Xóa
            </Button>
          </>
        )}
      </div>
    </li>
  );
}
