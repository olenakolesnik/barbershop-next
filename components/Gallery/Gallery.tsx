import Image from "next/image";
import css from "./Gallery.module.css";


export default function Gallery() {
  return (
    <section className={css.gallery} id="gallery">
      <Image
        src="/images/gallery1.webp"
        alt="Barbershop"
        width={180}
        height={240}
        className={css.galleryMobile}
      />

      <Image
        src="/images/gallery2.webp"
        alt="Barbershop"
        width={180}
        height={240}
        className={css.galleryMobile}
      />

  <Image
    src="/images/gallery3.webp"
    alt="Barbershop"
    width={180}
        height={240}
        className={css.galleryMobile}
  />

  <Image
    src="/images/gallery4.webp"
    alt="Barbershop"
    width={180}
        height={240}
        className={css.galleryMobile}
  />

  <Image
    src="/images/gallery4.webp"
    alt="Barbershop"
    width={180}
        height={240}
        className={css.galleryMobile}
      />
      <div className={css.imageWrapper}>
      <Image
        src="/images/imageTab22.webp"
        alt="Barbershop"
        width={525}
        height={350}
        className={css.galleryTablet}
        />
        </div>
        <div className={css.imageWrapper}>
      <Image
        src="/images/imageTab21.webp"
        alt="Barbershop"
        width={525}
        height={350}
        className={css.galleryTablet}
        />
        </div>
        <div className={css.imageWrapper}>
      <Image
        src="/images/imageTab19.webp"
        alt="Barbershop"
        width={525}
        height={350}
        className={css.galleryTablet}
        />
        </div>
      </section>
  )
}