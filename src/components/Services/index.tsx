import Link from "next/link";
import { SERVICES } from "@/lib/services";

const Services = () => {
  return (
    <section className="pb-[120px] pt-[60px]">
      <div className="container">
        <div className="-mx-4 flex flex-wrap">
          <div className="w-full px-4">
            <div className="mx-auto mb-12 max-w-[600px] text-center">
              <h2 className="mb-4 text-3xl font-bold text-black dark:text-white sm:text-4xl md:text-[45px]">
                Our Services
              </h2>
              <p className="text-base text-body-color dark:text-body-color-dark">
                End-to-end technology solutions designed for enterprise success
              </p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group block"
            >
              <div className="h-full rounded-xs border border-gray-2 bg-white p-8 shadow-sm transition-all hover:border-primary hover:shadow-md dark:border-gray-dark dark:bg-gray-dark">
                <h3 className="mb-4 text-xl font-bold text-black dark:text-white">
                  {service.title}
                </h3>
                <p className="mb-6 text-base text-body-color dark:text-body-color-dark">
                  {service.blurb}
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
};

export default Services;