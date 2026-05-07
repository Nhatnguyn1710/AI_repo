// Component gốc của Todo app.
// Vai trò Week 2:
// - gọi custom hook useTodos để lấy toàn bộ logic todo
// - dùng useTheme qua ThemeContext để đổi light/dark mode
// - bọc TodoStatsProvider để chia sẻ counts cho filter và summary
import { useTheme } from "../../context/ThemeContext";
import { TodoStatsProvider } from "../../context/TodoStatsContext";
import { useTodos } from "../../hooks/useTodos";
import Button from "../Button";
import TodoFilters from "./TodoFilters";
import TodoForm from "./TodoForm";
import TodoList from "./TodoList";
import TodoSummary from "./TodoSummary";
import "./todo.css";

export default function TodoApp() {
  const {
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
  } = useTodos();
  const { theme, toggleTheme } = useTheme();

  return (
    <TodoStatsProvider counts={counts}>
      <main className="app">
        <header className="header">
          <div>
            <h1>Todo App</h1>
            <p>Mini project: React Hooks and State Management</p>
          </div>
          <Button type="button" variant="subtle" onClick={toggleTheme}>
            {theme === "light" ? "Dark mode" : "Light mode"}
          </Button>
        </header>

        <TodoForm
          value={text}
          error={error}
          inputRef={inputRef}
          onChange={setText}
          onSubmit={addTodo}
        />

        <TodoFilters filter={filter} onChange={setFilter} />
        <TodoSummary />

        <div className="toolbar">
          <Button type="button" variant="subtle" onClick={toggleAll} disabled={!todos.length}>
            {counts.active === 0 ? "Bỏ chọn tất cả" : "Đánh dấu xong tất cả"}
          </Button>
          <Button
            type="button"
            variant="danger"
            onClick={clearCompleted}
            disabled={!counts.done}
          >
            Xóa tất cả việc đã xong
          </Button>
        </div>

        {apiError && <p className="error api-error">{apiError}</p>}

        <TodoList
          items={visibleTodos}
          filter={filter}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onSave={saveTodo}
        />
      </main>
    </TodoStatsProvider>
  );
}



