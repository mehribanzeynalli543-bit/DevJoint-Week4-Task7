import React, { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Xəta baş verdi:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-4 bg-red-50 border border-red-200 rounded text-center">
          <h3 className="text-red-600 font-bold text-lg mb-2">Oops! Nəsə səhv getdi.</h3>
          <p className="text-gray-600 text-sm">Bu hissədə xəta baş verdi, lakin tətbiqin qalan hissəsi işləməyə davam edir.</p>
        </div>
      );
    }

    return this.props.children;
  }
}