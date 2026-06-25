import Image from 'next/image'
import css from './Header.module.css'

export default function Header() {
  return (
    <>
      <section className={css.header} id='header'>
        <div className={css.container}>
        <Image src="/icons/menu.svg" alt="menu" width={24}
                height={24}
            className={css.icon} />
          <Image src="/icons/logo.svg" alt="menu" width={82}
                height={64}
            className={css.icon} />
          <Image src="/icons/call.svg" alt="menu" width={24}
                height={24}
                className={css.icon} />
        </div>
    </section>
    </>
  )
}