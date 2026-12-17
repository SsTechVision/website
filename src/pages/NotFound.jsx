import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import SeoHead from '../components/SeoHead';

export default function NotFound() {
  return (
    <>
      <SeoHead
        title="Page Not Found"
        description="The requested page could not be found on SS TechVision."
      />
      <section className="mx-auto max-w-3xl px-4 py-28 text-center sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-[#0D9488]">404</p>
        <h1 className="mt-3 text-4xl font-bold text-[var(--text-primary)] sm:text-5xl">
          Page Not Found
        </h1>
        <p className="mt-4 text-base text-[var(--text-secondary)]">
          The page you are looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#0D9488] to-[#4F46E5] px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:opacity-95"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
      </section>
    </>
  );
}
