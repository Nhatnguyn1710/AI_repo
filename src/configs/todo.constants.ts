// File cấu hình tĩnh cho Todo app.
// Các mảng filter/summary được component render bằng map, giúp UI dễ mở rộng hơn.
import type { TodoFilter } from "../utils/todo";

export const TODO_STORAGE_KEY = "todo_react_foundation";

export const TODO_FILTERS: Array<{ id: TodoFilter; label: string }> = [
  { id: "all", label: "Tất cả" },
  { id: "active", label: "Chưa xong" },
  { id: "done", label: "Đã xong" },
];

export const TODO_SUMMARY_ITEMS: Array<{ id: TodoFilter; label: string }> = [
  { id: "all", label: "Tổng" },
  { id: "active", label: "Chưa xong" },
  { id: "done", label: "Đã xong" },
];

export const TODO_FILTER_LABELS = Object.fromEntries(
  TODO_FILTERS.map(({ id, label }) => [id, label]),
) as Record<TodoFilter, string>;
