import React from "react";
import Greeting from "./Greeting";
import Counter from "./Counter";

// Main App component
const App: React.FC = () => {
  return (
    <div>
      {/* Using Greeting component with string prop */}
      <Greeting name="TypeScript Learner" />

      {/* Using Counter component */}
      <Counter />
    </div>
  );
};

export default App;
