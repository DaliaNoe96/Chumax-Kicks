function Button({ children, onClick, className = "" }) {
  return (
    <button
      onClick={onClick}
      className={`w-full rounded-xl bg-(--color-primary) py-3 font-semibold text-white transition duration-300 hover:bg-(--color-primary-hover) ${className}`}
    >
      {children}
    </button>
  );
}

export default Button;
