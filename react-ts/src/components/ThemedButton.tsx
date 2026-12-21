import type { ThemeType } from "../types";

type ThemedButtonProps = {
    theme: ThemeType;
    text: string;
};

function ThemedButton({ theme, text }: ThemedButtonProps) {
    const background = theme === "light" ? "white" : "black";

    const color = theme === "light" ? "black" : "white";

    return (
        <div
            style={{
                backgroundColor: background,
                color: color,
                padding: "30px",
                border: "1px solid gray"
            }}
        >
            <h2
            style = {{
                color: theme == "light" ? "#000000" : "#ffffff",
            }}
            >{text}</h2>

            <p>Текущая тема: {theme}</p>
        </div>
    );
}

export default ThemedButton;
