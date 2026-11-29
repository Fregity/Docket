import Image from "next/image";
import Link from "next/link";

type WordmarkProps = {
  /** Pass null to render the logo without making it a link. */
  href?: string | null;
  size?: "sm" | "md" | "lg";
  className?: string;
};

const LOGO_PX = { sm: 28, md: 40, lg: 56 } as const;

export function Wordmark({ href = "/", size = "md", className = "" }: WordmarkProps) {
  const px = LOGO_PX[size];
  const classes = `wordmark wordmark-${size} ${className}`.trim();

  const content = (
    <>
      <Image
        src="/icons/icon-192.png"
        alt=""
        width={px}
        height={px}
        className="wordmark-logo"
        priority
      />
      <span>DueBird</span>
    </>
  );

  if (href === null) {
    return <span className={classes}>{content}</span>;
  }

  return (
    <Link href={href} className={classes} aria-label="DueBird home">
      {content}
    </Link>
  );
}
