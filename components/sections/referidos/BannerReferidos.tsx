import Image from "next/image";
import type { ACFImage, ReferidosCard } from "@/lib/types";

type BannerReferidosProps = {
  background_image?: ACFImage;
  background_image_mobile?: ACFImage;
  title?: string;
  phrase?: string;
  cards?: ReferidosCard[];
  legal_text?: string;
};

function formatLegalText(html: string) {
  const termsUrl = "/terminos-y-condiciones";
  return html.replace(/<a\b[^>]*>[\s\S]*?<\/a>|<[^>]+>|[^<]+/gi, (part) => {
    if (/^<a\b/i.test(part)) {
      const text = part.replace(/<[^>]+>/g, "");
      return /\baqu[íi](?=\s|[.,;:!?)\]]|$)/i.test(text)
        ? `<a href="${termsUrl}">${text}</a>`
        : part;
    }
    if (part.startsWith("<")) return part;
    return part.replace(/\baqu[íi](?=\s|[.,;:!?)\]]|$)/gi, (text) => `<a href="${termsUrl}">${text}</a>`);
  });
}

/** `large`: en el diseño la cifra de la segunda tarjeta es un poco mayor. */
function BenefitCard({ card, large }: { card: ReferidosCard; large: boolean }) {
  return (
    <div className="flex items-end justify-between gap-12 border-0 border-b border-solid border-[#0b0b0b] pb-8 text-[#0b0b0b] md:w-305 md:pb-10">
      <div className="flex flex-col gap-2 font-poppins text-14 leading-19 md:text-15 md:leading-20">
        {card.label && <span className="font-bold">{card.label}</span>}
        {card.subtitle && <span className="font-light opacity-70">{card.subtitle}</span>}
      </div>
      {card.amount && (
        <span
          className={`whitespace-nowrap font-poppins font-bold leading-39 opacity-80 md:leading-42 ${large ? "text-36 md:text-39" : "text-32 md:text-34"}`}
        >
          {card.amount}
        </span>
      )}
    </div>
  );
}

export function BannerReferidos({
  background_image,
  background_image_mobile,
  title,
  phrase,
  cards,
  legal_text,
}: BannerReferidosProps) {
  const titleWords = title?.trim().split(/\s+/) ?? [];
  const titleLastWord = titleWords.pop();
  const titleFirstLine = titleWords.join(" ");
  const fondoMovil = background_image_mobile?.url ? background_image_mobile : background_image;

  return (
    <section
      data-layout="banner_referidos"
      className="relative min-h-566 w-full overflow-hidden bg-[#f9f9f9] md:min-h-762"
    >
      {fondoMovil?.url && (
        <Image
          src={fondoMovil.url}
          alt={fondoMovil.alt || ""}
          fill
          priority
          sizes="100vw"
          className="object-cover object-bottom md:hidden"
        />
      )}
      {/* La ilustración se funde con el fondo arriba y abajo, como en el diseño. */}
      {background_image?.url && (
        <div className="absolute inset-0 hidden [mask-image:linear-gradient(to_bottom,rgb(0_0_0/0.46),#000_9%,#000_82%,transparent)] md:block">
          <div className="absolute inset-x-0 -top-127 h-1003">
            <Image
              src={background_image.url}
              alt={background_image.alt || ""}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </div>
      )}

      <div className="relative z-10 mx-auto flex w-full max-w-1440 flex-col items-center px-15 pb-165 pt-44 text-center md:px-80 md:pb-80 md:pt-186">
        {title && (
          <h1 className="m-0 font-libre-bodoni text-47 font-bold leading-53 text-[#0b0b0b] md:text-70 md:leading-76">
            {titleFirstLine && <span className="block">{titleFirstLine}</span>}
            {titleLastWord && <span className="block">{titleLastWord}</span>}
          </h1>
        )}
        {phrase && (
          <div
            className="mt-11 font-poppins text-16 font-light leading-21 text-[#0b0b0b] md:mt-20 md:text-24 md:font-medium md:leading-29 md:opacity-80 [&_p]:m-0"
            dangerouslySetInnerHTML={{ __html: phrase }}
          />
        )}
        {cards && cards.length > 0 && (
          <div className="mt-35 flex w-283 flex-col gap-22 text-left md:mt-70 md:w-auto md:flex-row md:gap-24">
            {cards.map((card, index) => (
              <BenefitCard key={index} card={card} large={index === 1} />
            ))}
          </div>
        )}
        {legal_text && (
          <div
            className="referral-legal mt-10 font-poppins text-11 font-light leading-15 text-[#0b0b0b] md:mt-20 md:text-13 md:leading-18 [&_p]:m-0"
            dangerouslySetInnerHTML={{ __html: formatLegalText(legal_text) }}
          />
        )}
      </div>
    </section>
  );
}
