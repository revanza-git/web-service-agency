import Link from "next/link";

const CareersPreview = () => {
  return (
    <section className="border-t border-gray-2 py-16 dark:border-gray-dark">
      <div className="container">
        <div className="flex flex-wrap items-center justify-between">
          <div className="w-full px-4 lg:w-1/2">
            <h3 className="mb-4 text-2xl font-bold text-black dark:text-white sm:text-3xl">
              Join Our Team
            </h3>
            <p className="text-base text-body-color dark:text-body-color-dark">
              We&apos;re always looking for exceptional talent to help us deliver innovative solutions. Explore opportunities to grow your career with us.
            </p>
          </div>
          <div className="w-full px-4 text-left lg:w-auto lg:text-right">
            <Link
              href="/careers"
              className="inline-flex items-center text-base font-medium text-primary hover:opacity-80"
            >
              View open positions
              <svg
                className="ml-2 h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CareersPreview;