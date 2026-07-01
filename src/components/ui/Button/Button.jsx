function Button({ children, variant = "primary", onClick }) {
  const variants = {
    primary:
      "bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white",

    secondary:
      "border border-[var(--color-text)] text-white hover:bg-white hover:text-black",
  };

  return (
    <button
      onClick={onClick}
      className={`rounded-xl px-6 py-3 font-semibold transition duration-300 ${variants[variant]}`}
    >
      {children}
    </button>
  );
}

export default Button;
