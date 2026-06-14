import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import { posts, getPost } from "@/lib/posts";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const post = getPost(params.slug);
  return { title: post ? post.title : "Článek" };
}

export default function Post({ params }) {
  const post = getPost(params.slug);
  if (!post) notFound();

  return (
    <>
      <PageHeader title={post.title} />
      <article className="mx-auto max-w-3xl px-4 py-12">
        <div className="text-sm text-gray-500">
          {new Date(post.date).toLocaleDateString("cs-CZ")}
        </div>
        <div className="mt-6 space-y-4 text-lg leading-relaxed text-gray-700">
          {post.content.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/poptavka"
            className="rounded-md bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-dark"
          >
            Nezávazná poptávka
          </Link>
          <Link
            href="/blog"
            className="rounded-md border border-gray-300 px-6 py-3 font-semibold hover:bg-gray-50"
          >
            ← Zpět na blog
          </Link>
        </div>
      </article>
    </>
  );
}
