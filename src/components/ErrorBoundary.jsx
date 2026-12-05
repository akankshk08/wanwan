import { Component } from 'react';

/** Shows a friendly fallback instead of a blank screen if something unexpected breaks. */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) {
      return (
        <div className="fallback" role="alert">
          <p>Sorry — the invitation could not be shown.</p>
          <button type="button" className="btn btn--maroon" onClick={() => window.location.reload()}>Reload</button>
        </div>
      );
    }
    return this.props.children;
  }
}
