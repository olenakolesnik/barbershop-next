import ServiceCard from "./ServiceCard";
import css from "./Services.module.css";

import { services } from '@/data/services';


export default function Services() {
  return (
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
        <button className={css.button}>Записатися</button>
      </div>
    </section>
  );
}

 