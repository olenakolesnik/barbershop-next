"use client"
import { useState } from "react";
import ServiceCard from "./ServiceCard";
import css from "./Services.module.css";

import { services } from '@/data/services';
import BookingModal from "../BookingModal/BookingModal";


export default function Services() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  return (
    <>
    <section className={css.services} id="services">
      <div className="container">
        <h2 className={css.title}>Наші послуги</h2>

        <div className={css.grid}>
          {services.map(service => (
            <ServiceCard
              key={service.id}
              service={service}
            />
          ))}
        </div>
        <button className={css.button} type='button' onClick={() => setIsBookingModalOpen(true)}>Записатися</button>
      </div>
      </section>
       <BookingModal
              isOpen={isBookingModalOpen}
              onClose={() => setIsBookingModalOpen(false)}
            />
      </>
  );
}

 