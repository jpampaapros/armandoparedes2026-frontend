type BlogDondeSectionProps = {
  titulo?: string;
  direccion?: string;
  variant?: "default" | "plantilla1";
};

export function BlogDondeSection({
  titulo,
  direccion,
  variant = "default",
}: BlogDondeSectionProps) {
  if (!titulo && !direccion) return null;

  const titleClass =
    variant === "plantilla1"
      ? "m-0 font-poppins text-15 font-medium leading-20 text-[#383838] md:text-24 md:leading-29"
      : "m-0 font-poppins text-16 font-semibold leading-[1.5] text-near-black md:text-18";

  const addressClass =
    variant === "plantilla1"
      ? "m-0 font-poppins text-15 font-light leading-20 text-[#868686] md:text-17 md:leading-22"
      : "m-0 font-poppins text-16 font-normal leading-[1.5] text-near-black md:text-18 md:leading-[1.33]";

  return (
    <div className="flex flex-col gap-6 md:gap-16">
      {titulo ? <h2 className={titleClass}>{titulo}</h2> : null}
      {direccion ? <p className={addressClass}>{direccion}</p> : null}
    </div>
  );
}
