import { TODO_FILTER_LABELS } from "../../configs/todo.constants";
import type { Todo, TodoFilter } from "../../utils/todo";
import TodoItem from "./TodoItem";

type TodoListProps = {
  items: Todo[];
  filter: TodoFilter;
  onToggle: (todoId: number) => void;
  onDelete: (todoId: number) => void;
  onSave: (todoId: number, nextText: string) => void;
};

export default function TodoList({
  items,
  filter,
  onToggle,
  onDelete,
  onSave,
}: TodoListProps) {
  if (!items.length) {
    return (
      <p className="empty">
        Không có công việc nào trong bộ lọc "{TODO_FILTER_LABELS[filter]}".
      </p>
    );
  }

  return (
    <ul className="todo-list">
      {items.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onSave={onSave}
        />
      ))}
    </ul>
  );
}
