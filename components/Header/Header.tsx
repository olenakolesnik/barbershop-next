import Image from 'next/image'
import css from './Header.module.css'

export default function Header() {
  return (
    <>
     <header className={css.header}>
  <div className={css.container}>
    <button className={css.iconBtn} type="button" aria-label="Open menu">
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
    </>
  )
}