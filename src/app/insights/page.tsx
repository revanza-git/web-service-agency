import { Metadata } from "next";
import Link from "next/link";
import { POSTS } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Insights | Technology Trends & Best Practices",
  description: "Stay ahead with our latest thinking on technology trends, best practices, and digital transformation strategies.",
};

export default function InsightsPage() {
  return (
    <section className="pb-[120px] pt-[150px]">
      <div className="container">
        <div className="mx-auto max-w-[970px]">
          <div className="mb-12 text-center">
            <h1 className="mb-4 text-3xl font-bold text-black dark:text-white sm:text-4xl md:text-[45px]">
              Insights & Research
            </h1>
            <p className="mx-auto max-w-[600px] text-base text-body-color dark:text-body-color-dark sm:text-lg">
              Deep dives into technology trends, best practices, and lessons learned from building enterprise systems.
            </p>
          </div>

          <div className="space-y-8">
            {POSTS.map((post) => (
              <Link
                key={post.id}
                href="#"
                className="group block"
              >
                <div className="rounded-xs border border-gray-2 bg-white p-8 transition-all hover:border-primary hover:shadow-md dark:border-gray-dark dark:bg-gray-dark">
                  <p className="mb-2 text-sm text-body-color dark:text-body-color-dark">
                    {post.date}
                  </p>
                  <h2 className="mb-3 text-2xl font-bold text-black transition-colors group-hover:text-primary dark:text-white dark:group-hover:text-primary">
                    {post.title}
                  </h2>
                  <p className="text-base text-body-color dark:text-body-color-dark">
                    {post.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-base text-body-color dark:text-body-color-dark">
              More insights coming soon. Stay tuned for regular updates on technology trends and best practices.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}