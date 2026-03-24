import type { ButtonProps } from "../types/buttonTypes.ts";

export const ButtonPrimary = ({
  className = "",
  children,
  disabled,
  ...props
}: ButtonProps) => {
  return (
    <button
      disabled={disabled}
     className={`
        flex items-center justify-center gap-2
        bg-accent-light text-white font-bold 
        py-3 px-6 rounded-full shadow-md 
        transition-all duration-200 ease-in-out
        hover:brightness-110 hover:shadow-lg hover:-translate-y-0.5
        active:scale-[0.98] active:translate-y-0
        disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:translate-y-0 disabled:hover:brightness-100
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
};
