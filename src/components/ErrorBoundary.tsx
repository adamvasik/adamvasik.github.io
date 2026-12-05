import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, errorMessage: error.message };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            width: '100vw',
            height: '100vh',
            display: 'grid',
            placeItems: 'center',
            background: '#05080f',
            color: '#f1f5f9',
            padding: '24px',
            textAlign: 'center',
          }}
        >
          <div style={{ maxWidth: '460px' }}>
            <h1 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '26px', marginBottom: '10px' }}>
              3D Studio Context Interrupted
            </h1>
            <p style={{ color: '#94a3b8', fontSize: '14px', lineHeight: 1.6, marginBottom: '18px' }}>
              WebGL failed to initialize cleanly on this device ({this.state.errorMessage}).
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="btn-primary"
            >
              Reload Studio
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
