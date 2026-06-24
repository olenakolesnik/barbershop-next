import Image from "next/image";
import css from "./ServiceCard.module.css";

type Service = {
    id: number;
    title: string;
    description: string;
    duration: string;
    price: string;
    icon: string;
}

type ServiceCardProps = {
    service: Service;
}

export default function ServiceCard({ service }: ServiceCardProps) {
    return (
        <fieldset className={css.card}>
        <legend className={css.legend}>
          <div className={css.iconBox}>
            <Image
              src={service.icon}
              alt={service.title}
              width={19}
              height={19}
            />
          </div>
      
          <h3 className={css.title}>{service.title}</h3>
        </legend>
      
        <p className={css.description}>{service.description}</p>
      
        <div className={css.info}>
          <div className={css.meta}>
            <Image src="/icons/clock.svg" alt="clock" width={18} height={18} />
            <span className={css.clock}>{service.duration}</span>
          </div>
      
          <div className={css.meta}>
            <Image src="/icons/price-tag.svg" alt="price tag" width={18} height={18} />
            <span className={css.price}>{service.price}</span>
          </div>
        </div>
      </fieldset>
    );
  }