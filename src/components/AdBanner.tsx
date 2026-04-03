export function AdBanner() {
  return (
    <section className="py-12 bg-muted/50">
      <div className="container-custom">
        <div className="max-w-5xl mx-auto">
          {/* Ad Placeholder */}
          <div className="bg-card border-2 border-dashed border-border rounded-xl p-8 text-center">
            <div className="flex flex-col items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
                <svg
                  className="w-8 h-8 text-muted-foreground"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <div>
                <p className="text-lg font-semibold text-foreground mb-1">
                  Advertisement Space
                </p>
                <p className="text-sm text-muted-foreground">
                  Google AdSense or affiliate links can be placed here
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}