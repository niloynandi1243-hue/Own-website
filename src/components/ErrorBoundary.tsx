import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, ErrorBoundaryState> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, message: error.message };
  }

  render() {
    if (this.state.hasError) {
      const isBn = document.documentElement.getAttribute('data-lang') === 'bn';
      return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-[var(--bg-canvas)] text-[var(--text-primary)]">
          <div className="max-w-md w-full rounded-3xl p-8 bg-[var(--bg-surface)] border border-[var(--border-hairline)] shadow-[var(--shadow-card)] text-center space-y-4">
            <h2 className="font-serif-display text-2xl font-bold">
              {isBn ? 'কিছু একটা সমস্যা হয়েছে' : 'Something went wrong'}
            </h2>
            <p className="text-sm text-[var(--text-secondary)]">
              {isBn
                ? 'পৃষ্ঠাটি রিলোড করে আবার চেষ্টা করুন।'
                : 'Please reload the page and try again.'}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-6 py-2.5 rounded-full text-sm font-medium bg-[#152238] text-white dark:bg-[#f3c26b] dark:text-[#0b1424] cursor-pointer"
            >
              {isBn ? 'রিলোড করুন' : 'Reload'}
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
