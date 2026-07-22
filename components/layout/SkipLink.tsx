export function SkipLink() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-bg-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-hover"
    >
      Skip to main content
    </a>
  );
}
