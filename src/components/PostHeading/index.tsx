import Link from "next/link";

type Props = {
  children: React.ReactNode;
  url: string;
  as: "h1" | "h2";
};

export function PostHeading({ children, url, as: Tag = "h1" }: Props) {
  const headingClassesMap = {
    h1: "text-2xl/tight font-extrabold sm:text-4xl",
    h2: "text-xl/tight font-bold sm:text-3xl",
  };
  return (
    <Tag className={headingClassesMap[Tag]}>
      <Link className="hover:text-slate-800 transition" href={url}>
        {children}
      </Link>
    </Tag>
  );
}
