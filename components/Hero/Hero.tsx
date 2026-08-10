"use client";
import Image from 'next/image';
import css from './Hero.module.css';
import BookingModal from '../BookingModal/BookingModal';
import { useState } from 'react';


export default function Hero() {
   const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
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
         <Image
            src="/images/heroTab.webp"
            alt="boy"
            fill
            priority
            className={css.bgTablet}
        />
         <Image
            src="/images/heroD.webp"
            alt="boy"
            fill
            priority
            className={css.bgDesctop}
          />
        <div className={css.overlay}></div>
        <div className={css.container}>
          <div className={css.heroCard}>
        
      <h1 className={css.title}>the MAIN barbershop</h1>
      <p className={css.text}>Стиль, точність, характер –
              твоя ідеальна стрижка тут!</p>
            <button className={css.btn} type='button'
            onClick={() => setIsBookingModalOpen(true)}>Записатись</button>
          </div>
          <div className={css.socials}>
         <a href="#" aria-label="Facebook"><Image src="/icons/fb.svg" alt="Facebook" width={13} height={25}/></a>
                  <a href="#" aria-label="Instagram"><Image src="/icons/Inst.svg" alt="Instagram" width={20} height={20}/></a>
          </div>
          <button className={css.bookingBtn} type='button' onClick={() => setIsBookingModalOpen(true)}><Image src="/icons/calendarmob.svg" alt="calendar" width={24} height={24}/>
  </button>
          </div>
      </section>
       <BookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
      />
    </>
  )
}