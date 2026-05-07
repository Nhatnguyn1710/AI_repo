// GHI CHÚ WEEK 2: 7 REACT HOOKS TRONG TODO APP
// File này chỉ tổng hợp lý thuyết ngắn gọn và vai trò của hooks trong Todo app.
// Phần ví dụ code trong slide nằm ở file hooksSlideExamples.ts.

// 1. useState
// Khái niệm dễ nhớ:
// - useState dùng để lưu dữ liệu thay đổi trong component.
// - Khi state đổi, React render lại giao diện.
//
// Trong Todo app:
// - text: lưu nội dung đang nhập trong ô input.
// - error: lưu lỗi khi bấm Thêm nhưng input rỗng.
// - filter: lưu bộ lọc đang chọn: all / active / done.
// - isLoadingApi và apiError: lưu trạng thái gọi API.
// - theme trong ThemeContext: lưu light/dark mode.
//
// Xem ở:
// - useTodos.ts
// - TodoItem.tsx
// - ThemeContext.tsx



// 2. useReducer
// Khái niệm dễ nhớ:
// - useReducer dùng để quản lý state có nhiều hành động.
// - dispatch gửi action, reducer xử lý action và trả về state mới.
//
// Trong Todo app:
// - todos là danh sách công việc.
// - reducer xử lý các action như add, toggle, save, delete, clearCompleted, toggleAll, replace.
// - Nhờ vậy logic thay đổi danh sách todo nằm tập trung một chỗ.
//
// Xem ở:
// - useTodos.ts



// 3. useEffect
// Khái niệm dễ nhớ:
// - useEffect dùng để chạy việc phụ sau khi giao diện render.
// - Việc phụ có thể là gọi API, lưu dữ liệu, đổi title hoặc thao tác DOM.
//
// Trong Todo app:
// - Gọi API JSONPlaceholder khi app vừa mở.
// - Lưu todos vào localStorage.
// - Đổi tiêu đề tab theo số việc chưa xong.
// - Gắn theme vào thẻ html để CSS đổi light/dark mode.
//
// Xem ở:
// - useTodos.ts
// - ThemeContext.tsx

// 4. useRef
// Khái niệm dễ nhớ:
// - useRef dùng để giữ một tham chiếu qua các lần render.
// - Thường dùng để trỏ tới DOM, và đổi ref không làm render lại.
//
// Trong Todo app:
// - inputRef trỏ tới ô nhập todo.
// - Sau khi mở app hoặc thêm todo, app gọi inputRef.current?.focus() để đưa con trỏ về input.
//
// Xem ở:
// - useTodos.ts
// - TodoForm.tsx

// 5. useMemo
// Khái niệm dễ nhớ:
// - useMemo dùng để nhớ kết quả tính toán.
// - Chỉ tính lại khi dữ liệu phụ thuộc thay đổi.
//
// Trong Todo app:
// - counts: đếm tổng số việc, việc chưa xong, việc đã xong.
// - visibleTodos: lọc danh sách theo All / Active / Done.
// - value trong ThemeContext: giữ object context ổn định hơn.
//
// Xem ở:
// - useTodos.ts
// - ThemeContext.tsx

// 6. useCallback
// Khái niệm dễ nhớ:
// - useCallback dùng để nhớ một function.
// - Nếu dependency( Khi biến đó thay đổi, hook sẽ chạy lại hoặc tính lại.) không đổi, React dùng lại function cũ.
//
// Trong Todo app:
// - addTodo: thêm todo và validate input.
// - toggleTodo: tick hoàn thành/chưa hoàn thành.
// - saveTodo: lưu nội dung sau khi sửa.
// - deleteTodo: xóa một todo.
// - clearCompleted và toggleAll: xử lý các nút thao tác nhanh.
// - toggleTheme trong ThemeContext: đổi light/dark mode.
//
// Ghi nhớ nhanh:
// - useMemo nhớ kết quả.
// - useCallback nhớ function.
//
// Xem ở:
// - useTodos.ts
// - ThemeContext.tsx

// 7. useContext
// Khái niệm dễ nhớ:
// - useContext dùng để lấy dữ liệu dùng chung từ Context.
// - Giúp tránh truyền props qua nhiều tầng component.
//
// Trong Todo app:
// - ThemeContext chia sẻ theme và toggleTheme cho TodoApp.
// - TodoStatsContext chia sẻ counts cho TodoFilters và TodoSummary.
//
// Nếu không dùng useContext:
// - TodoApp sẽ phải truyền counts/theme qua props lòng vòng hơn.
//
// Xem ở:
// - ThemeContext.tsx
// - TodoStatsContext.tsx
// - TodoApp.tsx
// - TodoFilters.tsx
// - TodoSummary.tsx

export {};
