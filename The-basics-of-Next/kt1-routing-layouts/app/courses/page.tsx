import Link from "next/link";

interface Course {
  id: string;
  title: string;
}

export default function CoursesPage() {
  const courses: Course[] = [
    { id: "ts-basics", title: "TypeScript с нуля" },
    { id: "nextjs-router", title: "Next.js App Router и Layouts" },
    { id: "react-server", title: "Серверные и клиентские компоненты" },
  ];

  return (
    <div>
      <h1>Список курсов</h1>
      <ul>
        {courses.map((course) => (
          <li key={course.id}>
            <Link href={`/courses/${course.id}`}>{course.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}