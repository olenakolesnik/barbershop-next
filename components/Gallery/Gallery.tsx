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
      />

      <Image
        src="/images/gallery2.webp"
        alt="Barbershop"
        width={180}
        height={240}
      />

  <Image
    src="/images/gallery3.webp"
    alt="Barbershop"
    width={180}
    height={240}
  />

  <Image
    src="/images/gallery4.webp"
    alt="Barbershop"
    width={180}
    height={240}
      />
      </section>
  )
}