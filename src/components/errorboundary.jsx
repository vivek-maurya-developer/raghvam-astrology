import { Component } from "react";

class ErrorBoundary extends Component {
	constructor(props) {
		super(props);
		this.state = { hasError: false };
	}

	static getDerivedStateFromError() {
		return { hasError: true };
	}

	componentDidCatch(error) {
		console.error("Unhandled UI error:", error);
	}

	render() {
		if (this.state.hasError) {
			return <h2 style={{ padding: 20 }}>Something went wrong. Please refresh the page.</h2>;
		}

		return this.props.children;
	}
}

export default ErrorBoundary;
