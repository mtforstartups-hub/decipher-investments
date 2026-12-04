import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex-1 flex items-center justify-center p-12 text-center">
      <div>
        <h1 className="text-4xl font-display font-medium mb-4 text-navy">404</h1>
        <p className="text-muted mb-6">Page not found.</p>
        <Link
          href="/"
          className="text-sm font-semibold text-navy hover:text-yellow transition-colors underline underline-offset-4"
        >
          Return home
        </Link>
      </div>
    </div>
  );
}
