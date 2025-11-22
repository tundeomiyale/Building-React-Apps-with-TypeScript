import React from "react";

// Interface defining the props this component expects
interface GreetingProps {
  name: string; // 'name' must be a string
}

// Functional component with TypeScript typing
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};

export default Greeting;
