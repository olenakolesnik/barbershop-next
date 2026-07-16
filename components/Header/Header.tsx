"use client"


import Image from 'next/image'
import css from './Header.module.css'
import { useEffect, useState } from 'react'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <>
      <header className={`${css.header} ${scrolled ? css.scrolled : ""}`}>
        <div className={css.container}>
          <button className={css.iconBtn} type="button" aria-label="Open menu"
            onClick={() => setIsOpen(true)}>
            <Image src="/icons/menu.svg" alt="" width={24} height={24} />
          </button>

          <a href="#hero" className={css.logo} aria-label="Main Barbershop">
            <Image src="/icons/logo.svg" alt="Main Barbershop" width={82} height={64} />
          </a>

          <a href="tel:+380631256556" className={css.iconBtn} aria-label="Call">
            <Image src="/icons/call.svg" alt="" width={24} height={24} />
          </a>
        </div>
      </header>
      <div
        className={`${css.overlay} ${isOpen ? css.overlayOpen : ""}`}
        onClick={() => setIsOpen(false)}
      />

      <nav className={`${css.menu} ${isOpen ? css.menuOpen : ""}`}>
        <button
          className={css.closeBtn}
          onClick={() => setIsOpen(false)}
        >
           <Image src="/icons/close.svg" alt="" width={20} height={20} />
        </button>

        <ul className={css.menuList}>
          <li>
            <a href="#about" onClick={() => setIsOpen(false)}>
              Про нас
            </a>
          </li>

          <li>
            <a href="#services" onClick={() => setIsOpen(false)}>
              Послуги
            </a>
          </li>
 <li>
            <a href="#gallery" onClick={() => setIsOpen(false)}>
              Галерея
            </a>
          </li>
          <li>
            <a href="#contact" onClick={() => setIsOpen(false)}>
              Контакти
            </a>
          </li>
        </ul>
      </nav>
    </>
  );
}