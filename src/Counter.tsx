import React, { Component } from "react";

// Interface defining the state structure
interface CounterState {
  count: number; // 'count' must be a number
}

// Class component with TypeScript typing for state
class Counter extends Component<{}, CounterState> {
  // Initialize state with proper typing
  state: CounterState = {
    count: 0,
  };

  // Method with return type annotation
  increment = (): void => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;
