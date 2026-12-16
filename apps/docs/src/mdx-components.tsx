import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

const components: MDXComponents = {
  // Internal links navigate client side; external ones open in a new tab.
  a: ({ href = "", ...props }: ComponentPropsWithoutRef<"a">) =>
    href.startsWith("/") || href.startsWith("#") ? (
      <Link href={href} {...props} />
    ) : (
      <a href={href} target="_blank" rel="noreferrer" {...props} />
    ),
  // Long lines scroll natively instead of being captured by Lenis.
  pre: (props: ComponentPropsWithoutRef<"pre">) => (
    <pre data-lenis-prevent-horizontal tabIndex={0} {...props} />
  ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
