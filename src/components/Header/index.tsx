import Link from "next/link";

export const Header = () => {
  return (
    <header>
      <div>
        <h1 className="text-4xl/normal font-extrabold py-8 sm:text-5xl/normal sm:py-10 md:text-6xl/normal md:py-11 lg:text-7xl/normal lg:py-12">
          <Link href="/">The Blog</Link>
        </h1>
      </div>
    </header>
  );
};
