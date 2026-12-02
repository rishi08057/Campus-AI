import type { ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
  className?: string;
  size?: "default" | "wide" | "narrow";
};

export function Container({ children, className = "", size = "default" }: ContainerProps) {
  const maxWidth =
    size === "wide"
      ? "max-w-[1800px]"
      : size === "narrow"
      ? "max-w-[960px]"
      : "max-w-[1270px]";

  return (
    <div className={`mx-auto w-full ${maxWidth} px-4 sm:px-7 ${className}`.trim()}>
      {children}
    </div>
  );
}
