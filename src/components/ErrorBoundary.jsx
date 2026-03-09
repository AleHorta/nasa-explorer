import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      hasError: false
    };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Error captured by boundary:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div>
          <h2>Algo salió mal.</h2>
          <p>Por favor, intenta actualizar la página.</p>
        </div>
      );
    }
    return this.props.children;
  }
}
export default ErrorBoundary;