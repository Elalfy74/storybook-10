import "./button.css";

export interface ButtonProps {
  /** Is this the principal call to action on the page? */
  primary?: boolean;
  /** What background color to use */
  backgroundColor?: string;

  buttonProps: {
    label: string;
    onClick?: () => void;
  };
}

/** Primary UI component for user interaction */
export const Button = ({
  primary = false,
  backgroundColor,
  buttonProps,
}: ButtonProps) => {
  const mode = primary
    ? "storybook-button--primary"
    : "storybook-button--secondary";
  return (
    <button
      type="button"
      className={["storybook-button", mode].join(" ")}
      style={{ backgroundColor, padding: "10px 20px" }}
      onClick={buttonProps.onClick}
    >
      {buttonProps.label}
    </button>
  );
};
