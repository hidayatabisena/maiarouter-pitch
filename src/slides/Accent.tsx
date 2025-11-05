import { type ReactNode } from "react";

type AccentProps = {
  children: ReactNode;
};

export default function Accent({ children }: AccentProps) {
  return <span className="text-maia-accent">{children}</span>;
}
