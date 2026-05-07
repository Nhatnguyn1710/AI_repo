// Week 2 - useMemo/useReducer helpers:
// File này chứa kiểu dữ liệu và các hàm xử lý thuần cho todo.
// Các hàm ở đây không phụ thuộc React nên dễ tái sử dụng và dễ kiểm tra.
export type Todo = {
  id: number;
  text: string;
  done: boolean;
};

export type TodoFilter = "all" | "active" | "done";

export type TodoCounts = Record<TodoFilter, number>;

export const INITIAL_TODOS: Todo[] = [
  { id: 1, text: "Học JSX và conditional rendering", done: false },
  { id: 2, text: "Tách component và truyền props", done: true },
  { id: 3, text: "Luyện state và useEffect", done: false },
];

export function createTodo(text: string): Todo {
  return { id: Date.now(), text, done: false };
}

export function getTodoCounts(todos: Todo[]): TodoCounts {
  const done = todos.filter((todo) => todo.done).length;

  return {
    all: todos.length,
    active: todos.length - done,
    done,
  };
}

export function getVisibleTodos(todos: Todo[], filter: TodoFilter): Todo[] {
  if (filter === "active") return todos.filter((todo) => !todo.done);
  if (filter === "done") return todos.filter((todo) => todo.done);
  return todos;
}
