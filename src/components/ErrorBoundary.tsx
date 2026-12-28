import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || 'An unexpected rendering error occurred.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Riventa Seeds UI ErrorBoundary caught:', error, info.componentStack);
  }

  handleReload = (): void => {
    window.location.reload();
  };

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FFFFFF] text-[#202124] flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-2xl border border-[#E5E7EB] bg-[#F5F7F5] p-8 text-center shadow-sm">
            <div className="mx-auto mb-4 h-12 w-12 rounded-xl bg-[#EAF7EE] text-[#087443] flex items-center justify-center font-bold text-xl">
              R
            </div>
            <h1 className="text-xl font-bold text-[#202124] mb-2">
              Unable to display this page
            </h1>
            <p className="text-sm text-[#6B7280] mb-6 leading-relaxed">
              We encountered an unexpected issue loading Riventa Seeds. Please refresh the page to try again.
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#16A34A] text-white text-sm font-semibold hover:bg-[#087443] transition-colors cursor-pointer"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
