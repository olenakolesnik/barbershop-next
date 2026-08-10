"use client";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";
import css from "./Gallery.module.css";


export default function Gallery() {
  const images = [
    "/images/imgTab.webp",
    "/images/img2Tab.webp",
    "/images/img3Tab.webp",
    "/images/img4Tab.webp",
    "/images/img5Tab.webp",
    "/images/imageTab21.webp",
  ];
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
      <div className={css.galleryDesktop}>
   <Swiper
  modules={[Autoplay]}
  slidesPerView={1.6}
  centeredSlides
  loop
  spaceBetween={4}
  autoplay={{
    delay: 2500,
    disableOnInteraction: false,
  }}
  speed={800}
>
  {images.map((src, index) => (
    <SwiperSlide key={`${src}-${index}`}>
      <Image
        src={src}
        alt="Barbershop"
        width={525}
        height={350}
      />
    </SwiperSlide>
  ))}
</Swiper>
</div>
      </section>
  )
}