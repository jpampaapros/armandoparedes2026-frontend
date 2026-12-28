"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { resolveWordPressUrl, isExternalUrl } from "@/lib/urls";
import type { HeaderData } from "./Header";
import type { ACFLink, ACFImage } from "@/lib/types";
import { toArray } from "@/lib/utils";

function HeaderLink({ link, className, onClick }: { link?: ACFLink; className?: string; onClick?: () => void }) {
  if (!link?.url) return null;

  const children = link.title || link.url;

  if (isExternalUrl(link.url)) {
    return (
      <a
        href={link.url}
        className={className}
        target={link.target || "_blank"}
        rel="noopener noreferrer"
        onClick={onClick}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={resolveWordPressUrl(link.url)}
      className={className}
      target={link.target || undefined}
      prefetch={false}
      onClick={onClick}
    >
      {children}
    </Link>
  );
}

function HeaderImage({ image, className, priority }: { image?: ACFImage; className?: string; priority?: boolean }) {
  if (!image?.url) return null;
  return (
    <Image
      src={image.url}
      alt={image.alt || ""}
      className={className}
      width={image.width ?? 100}
      height={image.height ?? 100}
      priority={priority}
    />
  );
}

export function HeaderClient({ data }: { data: HeaderData }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const isOpenRef = useRef(isOpen);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [isOpen]);

  useEffect(() => {
    let previousScrollY = window.scrollY;
    let ticking = false;

    const updateHeader = () => {
      const currentScrollY = Math.max(window.scrollY, 0);
      const distance = currentScrollY - previousScrollY;

      if (currentScrollY <= 20 || isOpenRef.current) {
        setIsHeaderVisible(true);
      } else if (distance > 6) {
        setIsHeaderVisible(false);
      } else if (distance < -6) {
        setIsHeaderVisible(true);
      }

      previousScrollY = currentScrollY;
      ticking = false;
    };

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(updateHeader);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const openMenu = () => {
    isOpenRef.current = true;
    setIsHeaderVisible(true);
    setIsOpen(true);
  };

  const closeMenu = () => {
    isOpenRef.current = false;
    setIsOpen(false);
  };

  const allMenuItems = toArray(data.modal_menu?.menu).filter(({ link }) => Boolean(link?.url?.trim()));

  const menuItems = allMenuItems.filter(({ link }) => {
    return (
      link?.title?.trim().toLowerCase() !== "armando"
      && !/\/armando\/?(?:[?#].*)?$/i.test(link?.url ?? "")
    );
  });

  const contactLink = data.main_menu?.contact_link;
  const desktopNavLinks = [
    ...allMenuItems.map((item) => item.link),
    ...(contactLink?.url
      && !allMenuItems.some(
        (item) => resolveWordPressUrl(item.link?.url) === resolveWordPressUrl(contactLink.url),
      )
      ? [contactLink]
      : []),
  ];

  const desktopNavLinkClass =
    "header-contact-link inline-flex items-center text-13 font-light font-poppins leading-none text-white";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 h-56 bg-[#0b0b0b] md:h-55 md:bg-header-bg font-gotham text-header-text backdrop-blur-md transition-transform duration-500 ease-in-out motion-reduce:transition-none ${
          isHeaderVisible ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="relative flex h-full items-center justify-between px-23 md:px-80">
          <button
            type="button"
            className="absolute right-12 top-1/2 flex h-44 w-44 -translate-y-1/2 cursor-pointer items-center justify-center border-0 bg-transparent p-0 text-inherit md:hidden"
            onClick={openMenu}
            aria-label="Abrir menú"
          >
            <Image
              src="/images/menu-icon.svg"
              alt=""
              className="h-23 w-23"
              width={24}
              height={24}
            />
          </button>

          <Link href="/" className="block w-169 md:w-230">
            <HeaderImage image={data.logo} className="block h-auto w-full" priority />
          </Link>

          <nav
            aria-label="Principal"
            className="hidden items-center gap-32 md:flex lg:gap-40"
          >
            {desktopNavLinks.map((link, index) => (
              <HeaderLink key={`${link?.url ?? index}-${index}`} link={link} className={desktopNavLinkClass} />
            ))}
          </nav>
        </div>
      </header>

      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex h-full w-full bg-black md:bg-modal-bg"
          role="dialog"
          aria-modal="true"
          aria-label="Menú principal"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeMenu();
          }}
        >
          <button
            type="button"
            className="absolute right-20 top-33 z-20 flex h-20 w-20 cursor-pointer items-center justify-center border-0 bg-transparent p-0 md:right-57 md:top-33 md:h-24 md:w-24"
            onClick={closeMenu}
            aria-label="Cerrar menú"
          >
            <Image
              src="/images/close-icon.svg"
              alt=""
              className="h-auto w-full"
              width={20}
              height={20}
            />
          </button>

          <div className="header-menu-panel relative flex h-full min-h-0 w-full shrink-0 flex-col items-center overflow-y-auto overscroll-contain bg-black px-16 pb-24 pt-31 md:w-721 md:items-start md:bg-modal-bg md:px-80 md:pb-122">
            <Link href="/" className="block w-264 shrink-0" onClick={closeMenu}>
              <HeaderImage image={data.modal_menu?.logo} className="block h-auto w-full" priority />
            </Link>

            <ul className="header-menu-list flex w-256 shrink-0 list-none flex-col items-stretch gap-46 p-0 md:gap-30">
              {menuItems.map((item, index) => (
                <li key={index} className="text-center md:text-left">
                  <HeaderLink
                    link={item.link}
                    className="header-menu-link block w-full font-light leading-[1.2] text-header-text no-underline md:inline-block"
                    onClick={closeMenu}
                  />
                </li>
              ))}
            </ul>
          </div>

          {data.modal_menu?.image?.url && (
            <div
              className="relative hidden min-w-0 flex-1 bg-black bg-cover bg-center before:absolute before:inset-0 before:bg-modal-overlay before:content-[''] md:block"
              style={{ backgroundImage: `url(${data.modal_menu.image.url})` }}
            />
          )}
        </div>
      )}
    </>
  );
}
