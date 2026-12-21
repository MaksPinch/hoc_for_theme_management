import type { ComponentType } from "react";
import type { ThemeType } from "../types";

type Props = {
  theme: ThemeType;
  text: string;
};

function withTheme(Component: ComponentType<Props>) {

  function NewComponent(props: Props) {
    return (
      <Component
        theme={props.theme}
        text={props.text}
      />
    );
  }

  NewComponent.displayName =
    "withTheme(" + (Component.displayName || Component.name || "Component") + ")";

  return NewComponent;
}

export default withTheme;
