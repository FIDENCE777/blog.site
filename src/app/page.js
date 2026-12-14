import { Switch } from "./components/darklight";
import { Header } from "./components/header";
import { Main } from "./components/main";
import { Count } from "./components/test";
import { CountWord } from "./components/Text";

export default function Home() {
  return (
    <div className="min-w-screen min-h-screen bg-white">
      <Header />
      <Main />
      <Count />
      <Switch />
      <CountWord />
    </div>
  );
}
