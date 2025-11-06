import type { ButtonHTMLAttributes } from "react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { useMemo } from "react";

interface ActionButtonProps {
  buttonText: string | ReactNode;
  textColor?: string;
  backgroundColor?: string;
  textSize?: string;
  link?: string;
  width?: "full" | "fit" | string;
  attributes?: ButtonHTMLAttributes<HTMLButtonElement>;
  loading?: boolean;
  icon?: ReactNode;
  borderColor?: string;
  disabled?: boolean;
  className?: string;
  outline?: boolean;
}

const ActionButton = ({
  buttonText,
  link,
  textColor = "#FFFFFF",
  backgroundColor = "#E1781F",
  textSize = "14px",
  outline,
  icon,
  width,
  borderColor,
  attributes,
  loading = false,
  disabled = false,
  className = "",
}: ActionButtonProps) => {
  const computedStyles = useMemo(() => {
    const baseStyles: React.CSSProperties = {
      backgroundColor: outline ? 'transparent' : backgroundColor,
      color: textColor,
      borderColor: outline ? borderColor || backgroundColor : 'transparent',
      fontSize: textSize,
    };

    if (width) {
      baseStyles.width = width === "full" ? "100%" : width === "fit" ? "fit-content" : width;
    }

    return baseStyles;
  }, [backgroundColor, textColor, borderColor, textSize, width, outline]);

  const iconElement = useMemo(() => {
    if (!icon) return null;
    return <span className="mr-1.5 text-lg">{icon}</span>;
  }, [icon]);

  const buttonContent = useMemo(() => {
    if (loading) {
      return (
        <>
          <span className="mr-2 flex items-center gap-2">{buttonText}</span>
          <div className="w-5 h-5 border-t-transparent border-b-transparent border-r-transparent border-l-transparent border-2 border-white rounded-full animate-spin"></div>
        </>
      );
    }
    return <span className="flex items-center gap-2">{buttonText}</span>;
  }, [buttonText, loading, textColor]);

  const baseClassName = "w-full px-4 py-2.5 flex items-center rounded-full border relative z-10";
  const finalClassName = `${baseClassName} ${className}`.trim();

  if (link) {
    return (
      <Link
        style={computedStyles}
        to={link}
        className={`action-button text-center inline-block rounded-full ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        <div className="w-full px-4 py-2.5 flex items-center">
          {iconElement}
          {buttonText}
        </div>
      </Link>
    );
  }

  return (
    <button
      style={computedStyles}
      disabled={disabled || loading}
      {...attributes}
      className={finalClassName}
    >
      <div className="w-fit mx-auto flex items-center text-nowrap">
        {iconElement}
        {buttonContent}
      </div>
    </button>
  );
};

export default ActionButton;
