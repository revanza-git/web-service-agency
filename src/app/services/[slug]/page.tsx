import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SERVICES } from "@/lib/services";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) {
    return {
      title: "Service Not Found",
    };
  }
  return {
    title: `${service.title} | Technology Services`,
    description: service.shortDescription,
  };
}

export async function generateStaticParams() {
  return SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <section className="pb-[120px] pt-[150px]">
      <div className="container">
        <div className="mx-auto max-w-[970px]">
          <div className="mb-8">
            <Link
              href="/services"
              className="mb-4 inline-flex items-center text-base text-body-color hover:text-primary dark:text-body-color-dark dark:hover:text-primary"
            >
              <svg
                className="mr-2 h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              Back to Services
            </Link>
          </div>
          
          <h1 className="mb-6 text-3xl font-bold text-black dark:text-white sm:text-4xl md:text-[45px]">
            {service.title}
          </h1>
          
          <p className="mb-12 text-lg text-body-color dark:text-body-color-dark">
            {service.shortDescription}
          </p>

          <div className="mb-12">
            <h2 className="mb-4 text-2xl font-bold text-black dark:text-white">
              The Problem
            </h2>
            <p className="text-base leading-relaxed text-body-color dark:text-body-color-dark">
              {service.problem}
            </p>
          </div>

          <div className="mb-12">
            <h2 className="mb-4 text-2xl font-bold text-black dark:text-white">
              Our Approach
            </h2>
            <p className="text-base leading-relaxed text-body-color dark:text-body-color-dark">
              {service.approach}
            </p>
          </div>

          <div className="mb-12">
            <h2 className="mb-4 text-2xl font-bold text-black dark:text-white">
              Expected Outcomes
            </h2>
            <p className="text-base leading-relaxed text-body-color dark:text-body-color-dark">
              {service.outcomes}
            </p>
          </div>

          <div className="border-t border-gray-2 pt-8 dark:border-gray-dark">
            <h3 className="mb-4 text-xl font-bold text-black dark:text-white">
              Ready to get started?
            </h3>
            <p className="mb-6 text-base text-body-color dark:text-body-color-dark">
              Let&apos;s discuss how our {service.title.toLowerCase()} services can help transform your business.
            </p>
            <Link
              href="/contact"
              className="inline-block rounded-xs bg-primary px-8 py-4 text-base font-semibold text-white duration-300 ease-in-out hover:bg-primary/90"
            >
              Schedule a consultation
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}