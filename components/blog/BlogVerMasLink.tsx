import Image from "next/image";

type BlogVerMasLinkProps = {
  className?: string;
};

export function BlogVerMasLink({ className }: BlogVerMasLinkProps) {
  return (
    <span
      className={`inline-flex items-center gap-4 font-poppins text-13 font-light leading-18 text-[#0b0b0b] ${className ?? ""}`}
    >
      Ver más
      <Image
        src="/icons/nav-arrow-forward.svg"
        alt=""
        width={13}
        height={13}
        className="size-13"
        aria-hidden
      />
    </span>
  );
}