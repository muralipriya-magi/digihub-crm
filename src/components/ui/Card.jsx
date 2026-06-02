export default function Card({
  children,
  className = "",
}) {
  return (
    <div
      className={`
        bg-white/55
        backdrop-blur-2xl

        border border-white/40

        rounded-[32px]

        shadow-[0_10px_40px_rgba(0,0,0,0.05)]

        ${className}
      `}
    >
      {children}
    </div>
  );
}