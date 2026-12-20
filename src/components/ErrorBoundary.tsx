import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application error caught by ErrorBoundary:', error, info);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#26070D] text-[#FAF4E8] flex items-center justify-center px-6 royal-jaali-bg">
          <div className="max-w-md text-center space-y-5 border border-[#DFBC7E]/30 bg-[#360B14]/90 p-10">
            <p className="text-xs tracking-[0.2em] uppercase text-[#DFBC7E]">
              Rimpy Bridal Store
            </p>
            <h1 className="font-serif text-4xl font-medium">
              We are restoring your view
            </h1>
            <p className="text-sm text-[#DFD0B8] leading-relaxed">
              Something unexpected interrupted the page. Please reload to
              continue exploring our royal bridal collection.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-6 py-3 text-sm font-medium bg-[#C9A25B] text-[#1A0408] hover:bg-[#DFBC7E] transition-colors cursor-pointer"
            >
              Reload Boutique
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
