import Link from "next/link";

interface Breadcrumb {
  label: string;
  href?: string;
}

interface PageBannerProps {
  title: string;
  subtitle?: string;
  breadcrumbs: Breadcrumb[];
  gradient?: boolean;
}

export default function PageBanner({
  title,
  subtitle,
  breadcrumbs,
  gradient = false,
}: PageBannerProps) {
  return (
    <section
      className={`${gradient ? "bg-gradient-to-br from-primary to-primary-dark" : "bg-primary"} py-20 text-white`}
    >
      <div className="max-w-[1200px] mx-auto px-6 text-center">
        <p className="text-blue-200 text-sm font-semibold mb-3 tracking-wider uppercase">
          {breadcrumbs.map((crumb, i) => (
            <span key={i}>
              {crumb.href ? (
                <Link
                  href={crumb.href}
                  className="hover:text-white transition-colors"
                >
                  {crumb.label}
                </Link>
              ) : (
                crumb.label
              )}
              {i < breadcrumbs.length - 1 && (
                <span className="mx-2 opacity-50">/</span>
              )}
            </span>
          ))}
        </p>
        <h1 className="text-4xl md:text-5xl font-extrabold font-headline leading-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 text-blue-100 text-lg max-w-2xl mx-auto">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
