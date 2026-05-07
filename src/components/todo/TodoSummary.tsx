// Week 2 - useContext:
// Component này cũng đọc counts từ TodoStatsContext để hiển thị thống kê.
// Đây là ví dụ chia sẻ dữ liệu cho nhiều component con mà không prop drilling.
import { TODO_SUMMARY_ITEMS } from "../../configs/todo.constants";
import { useTodoStats } from "../../context/TodoStatsContext";

export default function TodoSummary() {
  const counts = useTodoStats();

  return (
    <div className="summary">
      {TODO_SUMMARY_ITEMS.map((item) => (
        <div key={item.id}>
          <strong>{counts[item.id]}</strong>
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  );
}
