import { useState } from "react";
import reactLogo from "./assets/img/react.svg";
import viteLogo from "/vite.svg";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div class="container">
        <h1 class="say-hello">Hello Tutor!</h1>
      </div>
    </>
  );
}

export default App;
