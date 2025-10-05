import { Metadata } from "next";
import Link from "next/link";
import { ROLES } from "@/lib/roles";

export const metadata: Metadata = {
  title: "Careers | Join Our Team",
  description: "Explore career opportunities and join our team of passionate technologists building the future of enterprise systems.",
};

export default function CareersPage() {
  return (
    <section className="pb-[120px] pt-[150px]">
      <div className="container">
        <div className="mx-auto max-w-[970px]">
          <div className="mb-12 text-center">
            <h1 className="mb-4 text-3xl font-bold text-black dark:text-white sm:text-4xl md:text-[45px]">
              Join Our Team
            </h1>
            <p className="mx-auto max-w-[600px] text-base text-body-color dark:text-body-color-dark sm:text-lg">
              We&apos;re building a culture of innovation, excellence, and continuous learning. Join us in delivering transformative technology solutions.
            </p>
          </div>

          <div className="mb-12">
            <h2 className="mb-6 text-2xl font-bold text-black dark:text-white">
              Why Work With Us
            </h2>
            <div className="prose prose-gray max-w-none dark:prose-invert">
              <p className="mb-4 text-base leading-relaxed text-body-color dark:text-body-color-dark">
                We believe in empowering our team members to do their best work. Our distributed team enjoys flexibility, autonomy, and the opportunity to work on challenging projects that make a real impact.
              </p>
              <p className="text-base leading-relaxed text-body-color dark:text-body-color-dark">
                We invest in our people through continuous learning opportunities, mentorship, and a collaborative environment where everyone&apos;s voice is heard. Join us if you&apos;re passionate about technology and want to grow your career alongside industry experts.
              </p>
            </div>
          </div>

          <div className="mb-12">
            <h2 className="mb-6 text-2xl font-bold text-black dark:text-white">
              Open Positions
            </h2>
            <div className="space-y-4">
              {ROLES.map((role) => (
                <div
                  key={role.id}
                  className="rounded-xs border border-gray-2 bg-white p-6 dark:border-gray-dark dark:bg-gray-dark"
                >
                  <div className="mb-4 flex flex-wrap items-start justify-between">
                    <div>
                      <h3 className="mb-2 text-xl font-bold text-black dark:text-white">
                        {role.title}
                      </h3>
                      <div className="flex flex-wrap gap-4 text-sm text-body-color dark:text-body-color-dark">
                        <span className="flex items-center">
                          <svg
                            className="mr-1 h-4 w-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                            />
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                            />
                          </svg>
                          {role.location}
                        </span>
                        <span>{role.type}</span>
                        <span>{role.department}</span>
                      </div>
                    </div>
                    <Link
                      href={`mailto:hr@example.com?subject=Application for ${role.title}`}
                      className="mt-4 inline-block rounded-xs bg-primary px-6 py-2 text-base font-medium text-white transition hover:bg-primary/90 sm:mt-0"
                    >
                      Apply
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xs border border-gray-2 bg-gray-1 p-8 text-center dark:border-gray-dark dark:bg-gray-dark">
            <h3 className="mb-4 text-xl font-bold text-black dark:text-white">
              Don&apos;t see the right role?
            </h3>
            <p className="mb-6 text-base text-body-color dark:text-body-color-dark">
              We&apos;re always looking for exceptional talent. Send us your resume and let us know how you can contribute to our team.
            </p>
            <Link
              href="mailto:hr@example.com?subject=General Application"
              className="inline-block text-base font-medium text-primary hover:opacity-80"
            >
              Send us your resume →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}