import ReactMarkDown from "react-markdown";
import rehypeSanitize from "rehype-sanitize";
import remarkGfm from "remark-gfm";

type Props = {
  markdown: string;
};

export function SafeMarkdown({ markdown }: Props) {
  return (
    <div className="prose prose-slate w-full max-w-none overflow-hidden prose-a:no-underline prose-a:hover:underline prose-a:transistion prose-a:text-blue-500 prose-a:hover:text-blue-700 prose-img:mx-auto md:prose-lg">
      <ReactMarkDown
        rehypePlugins={[rehypeSanitize]}
        remarkPlugins={[remarkGfm]}
        components={{
          table: ({ node, ...props }) => {
            if (!node?.children) return "";

            return (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px]" {...props} />
              </div>
            );
          },
        }}
      >
        {markdown}
      </ReactMarkDown>
    </div>
  );
}
