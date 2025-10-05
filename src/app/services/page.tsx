import { Metadata } from "next";
import Link from "next/link";
import { SERVICES } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services | Mission-Critical Technology Solutions",
  description: "Explore our comprehensive technology services designed to transform and scale your business operations.",
};

export default function ServicesPage() {
  return (
    <section className="pb-[120px] pt-[150px]">
      <div className="container">
        <div className="-mx-4 flex flex-wrap">
          <div className="w-full px-4">
            <div className="mx-auto mb-12 max-w-[600px] text-center">
              <h1 className="mb-4 text-3xl font-bold text-black dark:text-white sm:text-4xl md:text-[45px]">
                Our Services
              </h1>
              <p className="text-base text-body-color dark:text-body-color-dark sm:text-lg">
                Comprehensive technology solutions tailored to drive your business forward
              </p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {SERVICES.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group block"
            >
              <div className="h-full rounded-xs border border-gray-2 bg-white p-8 shadow-sm transition-all hover:border-primary hover:shadow-lg dark:border-gray-dark dark:bg-gray-dark">
                <h2 className="mb-4 text-2xl font-bold text-black dark:text-white">
                  {service.title}
                </h2>
                <p className="mb-6 text-base leading-relaxed text-body-color dark:text-body-color-dark">
                  {service.shortDescription}
                </p>
                <span className="inline-flex items-center text-base font-medium text-primary">
                  Learn more
                  <svg
                    className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}