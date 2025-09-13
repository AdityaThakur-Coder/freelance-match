import Link from "next/link";

export default function Header() {
  return (
    <header className="header">
      <h1>Freelance Match Platform</h1>
      <nav>
        <Link href="/">Home</Link> | <Link href="/post-job">Post Job</Link>
      </nav>
    </header>
  );
}
