import { useState } from "react";
import type { ThemeType } from "./types";
import ThemedButton from "./components/ThemedButton";
import withTheme from "./hoc/withTheme";

const NewThemedButton = withTheme(ThemedButton);
function App() {
  const [theme, setTheme] = useState<ThemeType>("light");

  function handleToggleTheme() {
    if (theme == "light") {
      setTheme("dark");
    } else {
      setTheme("light");
    }
  }

  return (
    <div>
      <h1>Управление темой</h1>

      <button onClick={handleToggleTheme}>
        Переключить тему
      </button>

      <NewThemedButton theme={theme} text="Изучаем HOC" />
    </div>
  );
}

export default App;
