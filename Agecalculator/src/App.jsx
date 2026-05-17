import React from "react";
import AgeCalculator from "./components/AgeCalculator";
import ErrorBoundary from "./components/ErrorBoundary";

function App() {
  return (
    <ErrorBoundary>
      <AgeCalculator />
    </ErrorBoundary>
  );
}

export default App;
