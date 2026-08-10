import Image from "next/image";
import css from "./Advantages.module.css";

export default function Advantages() {
  return (
    <section className={css.advantages} id="advantages">
      <div className="container">

        <div className={css.content}>
          <div className={css.box}>
          <div className={css.icon}>
            <Image src="/icons/Group.svg" alt="Бритва" width={28}
                height={28} className={css.iconMobile} />
              <Image src="/icons/Group.svg" alt="Бритва" width={50}
  height={50} className={css.iconDesctop}/>
          </div>
          <div className={css.description}>
          <h3 className={css.title}>Професійни догляд</h3>
          <p>
            Proin pretium accumsan dictum. Ut luctus, libero non interdum
            eleifend, est risus sollicitudin lectus, vitae aliquet velit justo
            at nulla. Integer porta tincidunt viverra.
          </p>
            </div>
          </div>
          <div className={css.box}>
          <div className={css.icon}>
            <Image src="/icons/armchair.svg" alt="Крісло" width={28}
                height={28} className={css.iconMobile} />
               <Image src="/icons/armchair.svg" alt="Крісло" width={50}
  height={50} className={css.iconDesctop}/>
            </div>
            <div className={css.description}>
          <h3 className={css.title}>Атмосфера та сервіс</h3>
          <p>
            Sed mi mi, blandit scelerisque sodales ut, commodo ac metus. In at
            erat pulvinar, iaculis felis id, dapibus tellus. Vestibulum a dui
            at velit scelerisque bibendum in ut metus.
              </p>
              </div>
          </div>
          <div className={css.box}>
          <div className={css.icon}>
            <Image src="/icons/beard-oil.svg" alt="Масло для бороди" width={28}
                height={28} className={css.iconMobile} />
              <Image src="/icons/beard-oil.svg" alt="Масло для бороди" width={50}
  height={50} className={css.iconDesctop}/>
            </div>
            <div className={css.description}>
          <h3 className={css.title}>Якісні засоби догляду</h3>
          <p>
            Donec vehicula neque velit, id pulvinar ex mattis euismod. Fusce
            venenatis rutrum imperdiet. Proin iaculis quam ipsum, nec eleifend
            eros sodales ut.
              </p>
              </div>
          </div>
          </div>
      </div>
    </section>
  )
}