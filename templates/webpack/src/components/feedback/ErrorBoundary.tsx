import React, { type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Render error captured by boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <section className="status-panel error-panel">
          <p className="eyebrow">Build Status</p>
          <h2>页面发生异常</h2>
          <p>请刷新页面重试，或检查最近变更的模块与构建配置。</p>
        </section>
      );
    }

    return this.props.children;
  }
}
