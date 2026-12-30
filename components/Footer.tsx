import type { ReactNode } from "react";
import Image from "next/image";
import { faFacebookF, faInstagram, faLinkedinIn, faSpotify } from "@fortawesome/free-brands-svg-icons";
import Link from "next/link";
import { createWordPressRestClient } from "@/lib/wordpress-rest-client";
import { resolveWordPressUrl, isExternalUrl } from "@/lib/urls";
import type { ACFImage, ACFLink, ACFList } from "@/lib/types";
import { toArray } from "@/lib/utils";
import { getHeaderData } from "@/components/Header";

export type FooterLinkItem = {
  link?: ACFLink;
  icon?: ACFImage;
};

export type FooterLinkColumn = {
  title?: string;
  links?: ACFList<FooterLinkItem>;
};

export type FooterInfoColumn = {
  title?: string;
  description?: string;
  redes?: ACFList<{ icon?: ACFImage; link?: ACFLink }>;
};

export type FooterData = {
  title?: string;
  columns?: {
    link_columns?: ACFList<FooterLinkColumn>;
    info_column?: FooterInfoColumn;
  };
};

const linkClassName =
  "flex min-h-19 items-center gap-12 font-poppins text-13 font-light leading-19 text-[#f9f9f9] md:inline-flex md:min-h-20 md:text-15 md:leading-20 no-underline transition-opacity hover:opacity-80";

function FooterLink({ item }: { item?: FooterLinkItem }) {
  const url = item?.link?.url;
  if (!url) return null;

  const { link, icon } = item;
  const children = (
    <>
      {icon?.url && (
        <Image
          src={icon.url}
          alt=""
          width={20}
          height={17}
          className="hidden h-17 w-20 shrink-0 object-contain md:block"
          unoptimized
        />
      )}
      <span>{link?.title || url}</span>
    </>
  );

  if (isExternalUrl(url)) {
    return (
      <a
        href={url}
        className={linkClassName}
        target={link?.target || "_blank"}
        rel="noopener noreferrer"
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={resolveWordPressUrl(url)} className={linkClassName} target={link?.target || undefined} prefetch={false}>
      {children}
    </Link>
  );
}

function SocialLink({
  item,
  plain = false,
}: {
  item?: { icon?: ACFImage; link?: ACFLink };
  plain?: boolean;
}) {
  const url = item?.link?.url;
  const iconUrl = item?.icon?.url;
  if (!url) return null;

  let hostname = "";
  try {
    hostname = new URL(url).hostname.toLowerCase();
  } catch {
    /* icono del CMS */
  }
  const matches = (domain: string) => hostname === domain || hostname.endsWith(`.${domain}`);
  const brandIcon = matches("facebook.com")
    ? faFacebookF
    : matches("instagram.com")
      ? faInstagram
      : matches("linkedin.com")
        ? faLinkedinIn
        : matches("spotify.com")
          ? faSpotify
          : undefined;
  if (!brandIcon && !iconUrl) return null;

  // Iconos del diseño móvil; en escritorio se mantienen los de FontAwesome.
  const mobileIcon = ["facebook", "instagram", "linkedin", "spotify"].find((name) => matches(`${name}.com`));

  const { link, icon } = item;

  const shellClass = plain
    ? "relative inline-flex h-28 w-28 md:h-30 md:w-30 shrink-0 items-center justify-center text-white transition-opacity hover:opacity-80"
    : "relative inline-flex h-[calc(30*var(--fx))] w-[calc(30*var(--fx))] shrink-0 items-center justify-center overflow-hidden rounded-full border-[calc(1.5*var(--fx))] border-solid border-white text-white transition-all duration-200 delay-200 ease-linear hover:bg-white hover:text-[#212121]";

  return (
    <a
      href={url}
      target={link?.target || "_blank"}
      rel="noopener noreferrer"
      aria-label={link?.title || url}
      className={shellClass}
    >
      {plain && mobileIcon ? (
        <Image
          src={`/images/footer/${mobileIcon}.svg`}
          alt=""
          width={30}
          height={30}
          className="h-28 w-28 md:hidden"
          unoptimized
        />
      ) : null}
      {brandIcon ? (
        <svg
          viewBox={`0 0 ${brandIcon.icon[0]} ${brandIcon.icon[1]}`}
          className={plain ? "hidden h-30 w-30 md:block" : "h-[calc(16*var(--fx))] w-[calc(16*var(--fx))]"}
          fill="currentColor"
          aria-hidden="true"
        >
          {(Array.isArray(brandIcon.icon[4]) ? brandIcon.icon[4] : [brandIcon.icon[4]]).map((path, index) => (
            <path key={index} d={path} />
          ))}
        </svg>
      ) : (
        <Image
          src={iconUrl!}
          alt={icon?.alt || link?.title || ""}
          width={30}
          height={30}
          className="h-30 w-30 object-contain"
          unoptimized
        />
      )}
    </a>
  );
}

function Description({ text }: { text?: string }) {
  if (!text) return null;

  return (
    <div
      className="flex flex-col gap-9 font-poppins text-13 font-light leading-28 text-[#f9f9f9] md:gap-12 md:text-15 md:leading-20 [&_p]:m-0 max-md:[&_p]:-mt-5 [&_p]:font-light"
      dangerouslySetInnerHTML={{ __html: text }}
    />
  );
}

/** En móvil el diseño va en minúsculas con mayúscula inicial, aunque el CMS lo guarde en mayúsculas. */
const headlineLineClass = "block whitespace-nowrap max-md:lowercase";

/** Titular del footer: dos líneas en la coma (Figma); evita que cada palabra del typewriter rompa en su propia fila. */
function FooterHeadline({ text }: { text: string }) {
  const trimmed = text.trim();
  const comma = trimmed.indexOf(",");
  const line1 = comma >= 0 ? trimmed.slice(0, comma + 1).trim() : trimmed;
  const line2 = comma >= 0 ? trimmed.slice(comma + 1).trim() : "";

  return (
    <h2 className="footer-headline m-0 w-full font-libre-bodoni font-normal normal-case leading-64 text-white md:leading-[1.05]">
      <span className={`${headlineLineClass} max-md:first-letter:uppercase`}>{line1}</span>
      {line2 ? <span className={headlineLineClass}>{line2}</span> : null}
    </h2>
  );
}

function FooterColumn({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col gap-9 text-[#f9f9f9] md:min-w-[140px] md:max-w-[210px] md:gap-12">
      {title ? <h3 className="m-0 font-poppins text-13 font-bold uppercase leading-19 md:text-17 md:normal-case md:leading-22">{title}</h3> : null}
      {children}
    </div>
  );
}

export async function Footer() {
  const client = createWordPressRestClient({
    cache: { revalidate: 3600, tags: ["wordpress-footer"] },
  });

  const [data, header] = await Promise.all([
    client.request<FooterData>("/wp-json/armando-paredes/v1/options/footer"),
    getHeaderData(),
  ]);

  const linkColumns = toArray(data.columns?.link_columns).filter(Boolean);
  const infoColumn = data.columns?.info_column;
  const redes = toArray(infoColumn?.redes);
  const logo = header.logo;
  const year = new Date().getFullYear();

  return (
    <footer className="w-full min-w-0 bg-black text-[#f9f9f9]">
      <div className="box-border flex w-full flex-col gap-38 px-23 pt-53 pb-30 md:gap-12 md:px-48 md:pt-81 md:pb-36">
        <div className="flex w-full flex-col gap-38 md:flex-row md:items-start md:justify-between md:gap-32">
          {data.title ? (
            <div className="footer-headline-slot min-w-0 flex-1">
              <FooterHeadline text={data.title} />
            </div>
          ) : null}

          <div className="grid w-full shrink-0 grid-cols-2 items-start gap-x-23 gap-y-30 md:w-max md:gap-x-72 md:gap-y-40 md:mb-50">
            {linkColumns.map((column, index) => (
              <FooterColumn key={index} title={column.title}>
                <ul className="m-0 flex list-none flex-col gap-9 p-0 md:gap-12">
                  {toArray(column.links).map((item, i) => (
                    <li key={i} className="m-0 p-0">
                      <FooterLink item={item} />
                    </li>
                  ))}
                </ul>
              </FooterColumn>
            ))}

            {infoColumn ? (
              <FooterColumn title={infoColumn.title}>
                <Description text={infoColumn.description} />
              </FooterColumn>
            ) : null}
          </div>
        </div>

        <hr className="m-0 w-full border-0 border-t border-white/25 md:border-[#333]" />

        <div className="flex flex-col-reverse gap-23 md:flex-row md:items-center md:justify-between md:pt-12">
          <div className="flex flex-col gap-9 md:gap-10">
            <Link href="/" className="inline-block w-fit" prefetch={false}>
              {logo?.url ? (
                <Image
                  src={logo.url}
                  alt={logo.alt || "Armando Paredes"}
                  width={264}
                  height={28}
                  className="h-auto w-207 object-contain md:h-28 md:w-auto md:max-w-[264px]"
                  unoptimized
                />
              ) : (
                <span className="font-poppins text-17 font-bold text-white">ARMANDO PAREDES</span>
              )}
            </Link>
            <p className="m-0 font-poppins text-12 font-light leading-19 text-[#555] md:text-15 md:leading-20">
              © {year} Armando Paredes
            </p>
          </div>

          {redes.length > 0 ? (
            <div className="flex items-center gap-11 md:gap-12">
              {redes.map((item, i) => (
                <SocialLink key={i} item={item} plain />
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </footer>
  );
}