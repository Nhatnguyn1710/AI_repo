// Week 2 - useEffect/localStorage:
// useTodos.ts gọi các hàm này trong useEffect để đọc và lưu danh sách todo.
// Tách ra file service giúp phần hook chính gọn hơn.
import { TODO_STORAGE_KEY } from "../configs/todo.constants";
import { INITIAL_TODOS, type Todo } from "../utils/todo";

export function loadTodos(): Todo[] {
  try {
    const saved = JSON.parse(localStorage.getItem(TODO_STORAGE_KEY) ?? "null");
    return Array.isArray(saved) ? saved : INITIAL_TODOS;
  } catch {
    return INITIAL_TODOS;
  }
}

export function saveTodos(todos: Todo[]) {
  localStorage.setItem(TODO_STORAGE_KEY, JSON.stringify(todos));
}
