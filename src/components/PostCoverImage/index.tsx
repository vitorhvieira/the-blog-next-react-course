import Image from "next/image";
import Link from "next/link";

type Props = {
  linkProps: React.ComponentProps<typeof Link>;
  imageProps: React.ComponentProps<typeof Image>;
};

export function PostCoverImage({ linkProps, imageProps }: Props) {
  return (
    <Link {...linkProps} className="w-full h-full overflow-hidden rounded-xl">
      <Image
        {...imageProps}
        className="w-full h-full object-cover object-center group-hover:scale-105 transition"
        alt={imageProps.alt}
      />
    </Link>
  );
}
