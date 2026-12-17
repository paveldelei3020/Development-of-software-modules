import Link from "next/link";

interface Post {
  id: string;
  title: string;
}

export default function BlogPage() {
  const posts: Post[] = [
    { id: "1", title: "Первый пост в App Router" },
    { id: "2", title: "Динамические сегменты и params" },
    { id: "3", title: "Разница между layout.tsx и template.tsx" },
  ];

  return (
    <div>
      <h1>Блог</h1>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <Link href={`/blog/${post.id}`}>{post.title}</Link>
          </li>
        ))}
      </ul>
      <p>
        <Link href="/blog/1/comments/5">
          Пример комментария №5 к посту №1
        </Link>
      </p>
    </div>
  );
}