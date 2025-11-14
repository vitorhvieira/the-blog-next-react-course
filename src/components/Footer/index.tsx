import Link from "next/link";

export function Footer() {
  return (
    <footer className="text-center pb-16">
      <span className="">Copyright &copy; {new Date().getFullYear()} - </span>
      <Link href="/"> The Blog</Link>
    </footer>
  );
}
