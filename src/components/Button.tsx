// Component dùng chung cho các nút trong app.
// Đây là phần hỗ trợ UI: nhận props như button thường và thêm variant để đổi style.
import type { ButtonHTMLAttributes, PropsWithChildren } from "react";

type ButtonVariant = "primary" | "subtle" | "danger";

type ButtonProps = PropsWithChildren<
  ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: ButtonVariant;
  }
>;

export default function Button({
  children,
  className = "",
  variant = "primary",
  ...props
}: ButtonProps) {
  const classes = [variant !== "primary" ? variant : "", className]
    .filter(Boolean)
    .join(" ");

  return (
    <button {...props} className={classes || undefined}>
      {children}
    </button>
  );
}
