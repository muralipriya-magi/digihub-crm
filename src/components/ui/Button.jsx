"use client";

import clsx from "clsx";

export default function Button({
  children,
  className,
  ...props
}) {
  return (
    <button
      className={clsx(
        `
        px-7 py-3.5
        rounded-full
        text-white
        font-semibold

        bg-gradient-to-r
        from-[#EC4899]
        via-[#C084FC]
        to-[#60A5FA]

        shadow-[0_10px_30px_rgba(192,132,252,0.25)]

        hover:scale-[1.03]
        hover:shadow-[0_12px_35px_rgba(96,165,250,0.28)]

        active:scale-[0.98]

        transition-all duration-300
        `,
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}