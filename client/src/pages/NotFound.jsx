import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="container-page flex min-h-screen flex-col items-center justify-center text-center">
      <span className="font-mono text-[13px] uppercase tracking-[0.16em] text-accent">404</span>
      <h1 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">Page not found</h1>
      <p className="mt-4 max-w-sm text-[14.5px] text-muted dark:text-muted-dark">
        The page you're looking for doesn't exist or may have moved.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink dark:bg-ink-dark px-6 py-3 text-[14px] font-medium text-base dark:text-base-dark hover:opacity-90"
      >
        <ArrowLeft className="h-4 w-4" /> Back home
      </Link>
    </div>
  );
}
