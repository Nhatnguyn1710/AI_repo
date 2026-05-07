import { createContext, useContext, type PropsWithChildren } from "react";
import type { TodoCounts } from "../utils/todo";

const TodoStatsContext = createContext<TodoCounts | null>(null);

export function TodoStatsProvider({
  counts,
  children,
}: PropsWithChildren<{ counts: TodoCounts }>) {
  return (
    <TodoStatsContext.Provider value={counts}>
      {children}
    </TodoStatsContext.Provider>
  );
}

export function useTodoStats() {
  // useContext: TodoFilters và TodoSummary đọc counts mà không cần nhận props trực tiếp.
  const counts = useContext(TodoStatsContext);

  if (!counts) {
    throw new Error("useTodoStats phải được dùng bên trong TodoStatsProvider.");
  }

  return counts;
}
