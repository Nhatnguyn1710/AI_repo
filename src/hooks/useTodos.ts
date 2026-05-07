// Logic chính của phần thực hành Week 2 nằm trong custom hook này.
// useTodos gom các kiến thức React Hooks vào một Todo app:
// state form, reducer quản lý danh sách, effect gọi API/lưu dữ liệu,
// ref focus input, memo lọc dữ liệu, callback cho các handler.
import {
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
  type SyntheticEvent,
} from "react";
import { fetchTodosFromApi } from "../services/todoApi";
import { loadTodos, saveTodos } from "../services/todoStorage";
import {
  createTodo,
  getTodoCounts,
  getVisibleTodos,
  type Todo,
  type TodoFilter,
} from "../utils/todo";

type TodosAction =
  | { type: "add"; text: string }
  | { type: "toggle"; todoId: number }
  | { type: "save"; todoId: number; text: string }
  | { type: "delete"; todoId: number }
  | { type: "clearCompleted" }
  | { type: "toggleAll"; shouldMarkDone: boolean }
  | { type: "replace"; todos: Todo[] };

// useReducer dùng reducer này để gom mọi cách thay đổi danh sách todo vào một nơi.
function todosReducer(todos: Todo[], action: TodosAction): Todo[] {
  switch (action.type) {
    case "add":
      return [createTodo(action.text), ...todos];
    case "toggle":
      return todos.map((todo) =>
        todo.id === action.todoId ? { ...todo, done: !todo.done } : todo,
      );
    case "save":
      return todos.map((todo) =>
        todo.id === action.todoId ? { ...todo, text: action.text } : todo,
      );
    case "delete":
      return todos.filter((todo) => todo.id !== action.todoId);
    case "clearCompleted":
      return todos.filter((todo) => !todo.done);
    case "toggleAll":
      return todos.map((todo) => ({ ...todo, done: action.shouldMarkDone }));
    case "replace":
      return action.todos;
  }
}

export function useTodos() {
  // useState: quản lý các state đơn giản của form, filter và trạng thái API.
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [filter, setFilter] = useState<TodoFilter>("all");
  const [isLoadingApi, setIsLoadingApi] = useState(true);
  const [apiError, setApiError] = useState("");

  // useReducer: quản lý danh sách todos vì có nhiều action thêm/sửa/xóa/toggle.
  const [todos, dispatch] = useReducer(todosReducer, undefined, loadTodos);

  // useRef: trỏ tới input để focus sau khi mở app hoặc thêm todo.
  const inputRef = useRef<HTMLInputElement>(null);

  // useMemo: chỉ tính lại thống kê và danh sách đang hiển thị khi dữ liệu liên quan đổi.
  const counts = useMemo(() => getTodoCounts(todos), [todos]);
  const visibleTodos = useMemo(
    () => getVisibleTodos(todos, filter),
    [todos, filter],
  );

  // useCallback: hàm gọi API được giữ ổn định để dùng an toàn trong useEffect.
  const replaceWithApiTodos = useCallback(async (signal?: AbortSignal) => {
    setIsLoadingApi(true);
    setApiError("");

    try {
      const apiTodos = await fetchTodosFromApi(signal);
      dispatch({ type: "replace", todos: apiTodos });
      setFilter("all");
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      setApiError("Không tải được dữ liệu từ JSONPlaceholder. Bạn thử lại nhé.");
    } finally {
      if (!signal?.aborted) {
        setIsLoadingApi(false);
        inputRef.current?.focus();
      }
    }
  }, []);

  // useEffect: focus input lần đầu sau khi component render.
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // useEffect: gọi API khi app mount; cleanup sẽ hủy request nếu component unmount.
  useEffect(() => {
    const controller = new AbortController();
    replaceWithApiTodos(controller.signal);

    return () => controller.abort();
  }, [replaceWithApiTodos]);

  // useEffect: lưu todos vào localStorage sau khi dữ liệu API tải xong.
  useEffect(() => {
    if (!isLoadingApi) {
      saveTodos(todos);
    }
  }, [isLoadingApi, todos]);

  // useEffect: cập nhật tiêu đề tab theo số việc chưa xong.
  useEffect(() => {
    document.title = `Todo: còn ${counts.active} việc`;
  }, [counts.active]);

  // useCallback: validate form rồi dispatch action thêm todo.
  const addTodo = useCallback(
    (event: SyntheticEvent<HTMLFormElement>) => {
      event.preventDefault();
      const nextText = text.trim();

      if (!nextText) {
        setError("Bạn chưa nhập nội dung.");
        inputRef.current?.focus();
        return;
      }

      dispatch({ type: "add", text: nextText });
      setText("");
      setError("");
      inputRef.current?.focus();
    },
    [text],
  );

  const handleXoa = useCallback(
  (id) => {
    console.log("Xóa item có id:");
    setItems(prev =>
      prev.filter(x => x.id !== id)
    );
  },
  [] // không phụ thuộc gì
);
const ketQua = useMemo(() => {
  // Tính toán phức tạp
  console.log("Tính toán lại vì danhSach hoặc tuKhoa thay đổi");
  return danhSach.filter(x =>
    x.ten.includes(tuKhoa)
  );
}, [danhSach, tuKhoa]);
// Chỉ tính lại khi danhSach/tuKhoa đổi


  // Các handler bên dưới đều dùng useCallback để truyền xuống component con ổn định hơn.
  const toggleTodo = useCallback((todoId: number) => {
    dispatch({ type: "toggle", todoId });
  }, []);

  const saveTodo = useCallback((todoId: number, nextText: string) => {
    dispatch({ type: "save", todoId, text: nextText });
  }, []);

  const deleteTodo = useCallback((todoId: number) => {
    dispatch({ type: "delete", todoId });
  }, []);

  const clearCompleted = useCallback(() => {
    dispatch({ type: "clearCompleted" });
  }, []);

  const toggleAll = useCallback(() => {
    const shouldMarkDone = todos.some((todo) => !todo.done);
    dispatch({ type: "toggleAll", shouldMarkDone });
  }, [todos]);

  return {
    text,
    error,
    filter,
    todos,
    counts,
    visibleTodos,
    apiError,
    inputRef,
    setText,
    setFilter,
    addTodo,
    toggleTodo,
    saveTodo,
    deleteTodo,
    clearCompleted,
    toggleAll,
  };
}
