import { Button } from "./components/ui/button";
import { APITester } from "./APITester";
import "./index.css";
import logo from "./logo.svg";
import reactLogo from "./react.svg";

export function App() {
  return (
    <div className="container mx-auto p-8 text-center relative z-10">
      <Button>Connect Your wallet</Button>
    </div>
  );
}

export default App;
