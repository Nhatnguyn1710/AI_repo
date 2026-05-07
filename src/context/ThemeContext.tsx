import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from "react";

type Theme = "light" | "dark";

type ThemeContextValue = {
  theme: Theme;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: PropsWithChildren) {
  // useState: lưu theme hiện tại của toàn app.
  const [theme, setTheme] = useState<Theme>("light");

  // useEffect: gắn theme vào thẻ html để CSS đổi giao diện light/dark.
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  // useCallback: giữ hàm toggleTheme ổn định khi truyền qua Context.
  const toggleTheme = useCallback(() => {
    setTheme((currentTheme) => (currentTheme === "light" ? "dark" : "light"));
  }, []);

  // useMemo: tránh tạo object value mới nếu theme/toggleTheme không đổi.
  const value = useMemo(
    () => ({
      theme,
      toggleTheme,
    }),
    [theme, toggleTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  // useContext: component con đọc theme mà không cần truyền props qua nhiều tầng.
  const value = useContext(ThemeContext);

  if (!value) {
    throw new Error("useTheme phải được dùng bên trong ThemeProvider.");
  }

  return value;
}
