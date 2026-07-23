import React, { Component, ErrorInfo, ReactNode } from 'react';
import { UtensilsCrossed, RefreshCw } from 'lucide-react';

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  public override state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public override componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('CRISP & CRUST Uncaught error:', error, errorInfo);
  }

  public override render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-stone-950 text-stone-100 flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-stone-900 border border-stone-800 rounded-3xl p-8 text-center space-y-6 shadow-2xl">
            <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mx-auto text-amber-500">
              <UtensilsCrossed className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h1 className="text-2xl font-black font-serif text-white">Something went wrong</h1>
              <p className="text-xs text-stone-400 leading-relaxed">
                An unexpected error occurred while loading the application. You can safely refresh to continue ordering.
              </p>
            </div>

            {this.state.error && (
              <div className="p-3 bg-stone-950 rounded-xl border border-stone-800 text-left overflow-auto max-h-32">
                <code className="text-[10px] text-red-400 font-mono break-all">
                  {this.state.error.message || String(this.state.error)}
                </code>
              </div>
            )}

            <button
              onClick={() => {
                this.setState({ hasError: false });
                window.location.reload();
              }}
              className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 hover:from-amber-400 hover:to-orange-400 text-stone-950 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-orange-950/40 transition-all"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Reload Application</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}




