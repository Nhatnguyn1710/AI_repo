// Week 2 - useContext:
// Component này đọc counts từ TodoStatsContext bằng useTodoStats.
// Nhờ vậy TodoApp không cần truyền counts trực tiếp qua props cho filter.
import { TODO_FILTERS } from "../../configs/todo.constants";
import { useTodoStats } from "../../context/TodoStatsContext";
import type { TodoFilter } from "../../utils/todo";

type TodoFiltersProps = {
  filter: TodoFilter;
  onChange: (filter: TodoFilter) => void;
};

export default function TodoFilters({ filter, onChange }: TodoFiltersProps) {
  const counts = useTodoStats();

  return (
    <div className="todo-filters">
      {TODO_FILTERS.map((item) => (
        <button
          key={item.id}
          type="button"
          className={filter === item.id ? "active" : ""}
          onClick={() => onChange(item.id)}
        >
          {item.label} <span>{counts[item.id]}</span>
        </button>
      ))}
    </div>
  );
}
