import { cx } from "@/lib/format";
import styles from "./Button.module.css";

type Props = {
  variant?: "primary" | "ghost";
  size?: "md" | "sm";
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
};

export function Button({ variant = "primary", size = "md", href, onClick, children }: Props) {
  const className = cx(styles.btn, styles[variant], size === "sm" && styles.sm);
  if (href) {
    return (
      <a className={className} href={href}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" className={className} onClick={onClick}>
      {children}
    </button>
  );
}
