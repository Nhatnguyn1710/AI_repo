// Week 2 - useEffect/fetch:
// File này tách riêng phần gọi API để useTodos.ts chỉ tập trung vào logic React Hooks.
// Dữ liệu từ JSONPlaceholder được đổi về đúng kiểu Todo của ứng dụng.
import type { Todo } from "../utils/todo";

const API_URL = "https://jsonplaceholder.typicode.com/todos?_limit=6";

type ApiTodo = {
  id: number;
  title: string;
  completed: boolean;
};

export async function fetchTodosFromApi(signal?: AbortSignal): Promise<Todo[]> {
  const response = await fetch(API_URL, { signal });

  if (!response.ok) {
    throw new Error("Cannot load todos from API.");
  }

  const data = (await response.json()) as ApiTodo[];

  return data.map((todo) => ({
    id: todo.id,
    text: todo.title,
    done: todo.completed,
  }));
}
