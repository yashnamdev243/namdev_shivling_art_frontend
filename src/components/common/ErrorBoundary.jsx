import React from "react";

function isChunkLoadError(error) {
  const message = String(error?.message || error || "");
  return (
    message.includes("Failed to fetch dynamically imported module") ||
    message.includes("Loading chunk") ||
    message.includes("Importing a module script failed") ||
    message.includes("error loading dynamically imported module")
  );
}

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, isChunkError: false };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      isChunkError: isChunkLoadError(error),
    };
  }

  componentDidCatch(error) {
    // Attempt a single guarded auto-reload on stale dynamic chunk errors.
    if (isChunkLoadError(error) && typeof window !== "undefined") {
      try {
        const key = "nds-chunk-reload-attempted";
        if (!sessionStorage.getItem(key)) {
          sessionStorage.setItem(key, String(Date.now()));
          window.location.reload();
        }
      } catch {
        // Storage unavailable: show manual reload UI below.
      }
    }
  }

  handleReload = () => {
    window.location.reload();
  };

  handleGoHome = () => {
    window.location.assign("/");
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center bg-[#FBF7EF] px-6 py-16 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#D4AF6A] bg-[#1C1A17] text-3xl text-[#D4AF6A]">
          ॐ
        </div>
        <h1 className="mt-6 text-2xl font-bold text-[#1C1A17]">
          {this.state.isChunkError
            ? "Website updated — please reload"
            : "Something went wrong"}
        </h1>
        <p className="mt-3 max-w-md text-sm leading-6 text-[#6B6459]">
          {this.state.isChunkError
            ? "A newer version of the website has been deployed. Reload the page to load the latest files."
            : "We ran into an unexpected display error. Reloading the page usually resolves this right away."}
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={this.handleReload}
            className="rounded-full bg-[#1C1A17] px-6 py-2.5 text-sm font-medium text-[#F2E3C8] transition hover:bg-[#2A2620]"
          >
            Reload Page
          </button>
          <button
            type="button"
            onClick={this.handleGoHome}
            className="rounded-full border border-[#1C1A17]/20 bg-white px-6 py-2.5 text-sm font-medium text-[#1C1A17] transition hover:border-[#A8823C]"
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }
}
