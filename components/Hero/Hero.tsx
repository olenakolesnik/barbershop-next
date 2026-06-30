import Image from 'next/image';
import css from './Hero.module.css';
import Header from '../Header/Header';

export default function Hero() {
  return (
    <>
      <section className={css.hero} id="hero">
    
        <Image
            src="/images/hero.webp"
            alt="boy"
            fill
            priority
            className={css.bg}
          />
        <div className={css.overlay}></div>
        <div className={css.container}>
          <Header/>
          <div className={css.heroCard}>
        
      <h1 className={css.title}>the MAIN barbershop</h1>
      <p className={css.text}>Стиль, точність, характер – <br/>
              твоя ідеальна стрижка тут!</p>
            <button className={css.btn} type='button'>Записатись</button>
          </div>
          <div className={css.socials}>
         <a href="#" aria-label="Facebook"><Image src="/icons/fb.svg" alt="Facebook" width={13} height={25}/></a>
                  <a href="#" aria-label="Instagram"><Image src="/icons/Inst.svg" alt="Instagram" width={20} height={20}/></a>
          </div>
          <a href="#contact" className={css.bookingBtn}><Image src="/icons/calendarmob.svg" alt="calendar" width={24} height={24}/>
  </a>
          </div>
          </section>
    </>
  )
}