import type { Metadata } from "next";

import { PageIntro } from "@/shared/components";

export const metadata: Metadata = {
  title: "Terms — Calarys",
  description: "Terms for using the Calarys blog.",
};

export default function TermsPage() {
  return (
    <PageIntro
      eyebrow="Legal"
      title="Terms"
      description="The ground rules for reading Calarys and using the code in its posts."
    >
      <h2>Using the site</h2>
      <p>
        You are welcome to read Calarys and copy the code snippets from its
        posts into your own projects.
      </p>

      <h2>No warranty</h2>
      <p>
        Posts and code are provided &quot;as is&quot;, without warranty of any
        kind. You are responsible for testing them in your own context.
      </p>

      <h2>Changes</h2>
      <p>
        These terms may be updated as the project evolves. The current version
        is always available on this page.
      </p>

      <h2>Contact</h2>
      <p>
        Reach out through the project&apos;s{" "}
        <a href="https://github.com/tizianocarranza/calarys">GitHub repository</a>.
      </p>
    </PageIntro>
  );
}
