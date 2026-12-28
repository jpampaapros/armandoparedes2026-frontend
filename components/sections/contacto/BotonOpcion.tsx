import type { ButtonHTMLAttributes } from "react";

type BotonOpcionProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "style" | "className"> & {
  activo: boolean;
  /** Color de fondo cuando está elegido. */
  color: string;
};

/** Botón de las pestañas de contacto y de las categorías de preguntas frecuentes. */
export function BotonOpcion({ activo, color, children, ...props }: BotonOpcionProps) {
  return (
    <button
      type="button"
      {...props}
      className={`flex h-34 cursor-pointer items-center justify-center rounded-4 border border-solid px-13 font-poppins text-13 font-light leading-18 whitespace-nowrap text-[#0b0b0b] transition-colors ${activo ? "" : "border-[#727272] bg-transparent hover:bg-[#0b0b0b]/5"}`}
      style={activo ? { backgroundColor: color, borderColor: color } : undefined}
    >
      {children}
    </button>
  );
}
