import React from "react";
import Counter from "./components/Counter";
import Auth from "./components/Auth";

function App() {
  return (
    <div>
      <h1>React + Redux + TypeScript</h1>
      <Auth />
      <Counter />
    </div>
  );
}

export default App;