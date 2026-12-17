import type { ReactNode } from "react";

interface CoursesLayoutProps {
  children: ReactNode;
}

export default function CoursesLayout({ children }: CoursesLayoutProps) {
  return (
    <section
      style={{
        border: "1px solid #888",
        padding: "16px",
        marginTop: "16px",
      }}
    >
      <h2>Раздел «Курсы»</h2>
      <p>Общий макет каталога и страниц курсов.</p>
      {children}
    </section>
  );
}