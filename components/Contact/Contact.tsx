import Image from 'next/image';
import css from './Contact.module.css';


export default function Contact() {
  return (
    <>
      <section className={css.contact} id="contact">
        <div className={css.container}>
          <Image
            src="/images/map.webp"
            alt="map"
            fill
            priority
            className={css.bg}
          />
           <Image
            src="/images/mapTab.webp"
            alt="map"
            fill
            priority
            className={css.bgTablet}
          />
           <Image
            src="/images/mapD.webp"
            alt="map"
            fill
            priority
            className={css.bgDesctop}
          />
          <div className={css.overlay}></div>
  <div className={css.locationCard}>
    <h2 className={css.locationTitle}>The Main Barbershop</h2>

    <a
      href="https://www.google.com/maps/search/?api=1&query=Львів,+вул.+Кульпарківська,+93"
      target="_blank"
      rel="noopener noreferrer"
      className={css.address}
            >
              <Image src="/icons/map.svg" alt="local" width={20}
                height={20}
                className={css.icon} />
      
      <span className={css.addressText}>Львів, вул. Кульпарківська, 93</span>
    </a>

    <a href="tel:+380777777777" className={css.phone}>
      +38 (077) 777 77 77
    </a>
          </div>
          </div>
</section>
    </>
  )
}