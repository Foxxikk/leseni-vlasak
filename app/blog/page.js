import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { posts } from "@/lib/posts";

export const metadata = { title: "Blog" };

export default function Blog() {
  return (
    <>
      <PageHeader
        title="Blog a aktuality"
        subtitle="Tipy a rady ze světa lešení, zateplení a stavebních prací."
      />
      <section className="mx-auto max-w-4xl px-4 py-12">
        <div className="grid gap-6">
          {posts.map((p) => (
            <Link
              key={p.slug}
              href={`/blog/${p.slug}`}
              className="block rounded-xl border border-gray-200 p-6 transition hover:shadow-md"
            >
              <div className="text-xs text-gray-500">
                {new Date(p.date).toLocaleDateString("cs-CZ")}
              </div>
              <h2 className="mt-1 text-xl font-semibold">{p.title}</h2>
              <p className="mt-2 text-gray-600">{p.perex}</p>
              <span className="mt-3 inline-block font-semibold text-brand-dark">
                Číst více →
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
