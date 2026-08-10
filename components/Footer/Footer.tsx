

import Image from 'next/image';
import css from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={css.footer}>
      <div className="container">
        <div className={css.box}>
        <nav className={css.nav}>
          <a href="#about">Про нас</a>
          <a href="#services">Послуги</a>
          <a href="#gallery">Галерея</a>
        </nav>

        <div className={css.contacts}>
          <a href="tel:+380777777777">+38 (077) 777 77 77</a>
          <a href="mailto:bershop@gmail.com">
            barbershop@gmail.com
          </a>
          <p>Львів, вул. Кульпарківська, 93</p>
        </div>
        </div>
        <div className={css.socialsBox}>
        <form className={css.form}>
          <label className={css.label}>Підписуйтесь</label>

          <div className={css.formRow}>
            <input type="email" placeholder="Email" />
            <button type="submit">Надіслати</button>
          </div>
        </form>

        <div className={css.socials}>
          <a href="#" aria-label="Facebook"><Image src="./icons/fb.svg" alt="Facebook" width={13} height={25}/></a>
          <a href="#" aria-label="Instagram"><Image src="./icons/Inst.svg" alt="Instagram" width={20} height={20}/></a>
        </div>
          </div>
          
        <div className={css.bottom}>
          <p>Всі права захищені. © Themainbarbershop 2025</p>
          <p>Розробка</p>
        </div>
      </div>
    </footer>
  );
}