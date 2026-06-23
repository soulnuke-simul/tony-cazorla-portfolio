import type { MDXComponents } from "mdx/types";
import Link from "next/link";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h2: ({ children, id, ...props }) => (
      <h2
        {...props}
        id={id ?? slugify(String(children))}
        className="article-heading"
      >
        <a href={`#${id ?? slugify(String(children))}`}>{children}</a>
      </h2>
    ),
    h3: ({ children, id, ...props }) => (
      <h3
        {...props}
        id={id ?? slugify(String(children))}
        className="article-subheading"
      >
        <a href={`#${id ?? slugify(String(children))}`}>{children}</a>
      </h3>
    ),
    a: ({ href = "", children, ...props }) =>
      href.startsWith("/") ? (
        <Link href={href} {...props}>
          {children}
        </Link>
      ) : (
        <a href={href} rel="noreferrer" target="_blank" {...props}>
          {children}
        </a>
      ),
    ...components,
  };
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
