import Image from 'next/image'
import css from './Masters.module.css'

export default function Masters() {
  return (
    <>
      <section className={css.masters} id='masters'>
        <div className={css.container}>
          <h2 className={css.title}>Наші майстри</h2>
          <div className={css.masterList}>
          <div className={css.masterCard}>
           <Image
                  src="/images/boy1D.webp"
                  alt="Barbershop"
                  width={600}
              height={338}
              className={css.masterImageD}
              />
               <Image
                  src="/images/boy1.webp"
                  alt="Barbershop"
                  width={321}
              height={361}
              className={css.masterImage}
              />
           
            <div className={css.overlay}></div>

<div className={css.info}>
  <h3 className={css.subtitle}>Олег</h3>
  <p className={css.text}>Старший майстер</p>
</div>
          </div>
            <div className={css.masterCard}>
              <Image
                  src="/images/boy2D.webp"
                  alt="Barbershop"
                  width={600}
              height={338}
              className={css.masterImageD}
              />
          <Image
                  src="/images/boy2.webp"
                  alt="Barbershop"
                  width={321}
              height={361}
              className={css.masterImage}
            />
             <div className={css.overlay}></div>

<div className={css.info}>
  <h3 className={css.subtitle}>Валентин</h3>
  <p className={css.text}>Старший майстер</p>
</div>
          </div>
         
            <div className={css.masterCard}>
              <Image
                  src="/images/GirlD.webp"
                  alt="Barbershop"
                  width={600}
              height={338}
              className={css.masterImageD}
              />
          <Image
                  src="/images/girl.webp"
                  alt="Barbershop"
                  width={321}
            height={361}
            className={css.masterImage}
          />
           <div className={css.overlay}></div>

<div className={css.info}>
  <h3 className={css.subtitle}>Марія</h3>
  <p className={css.text}>Майстер</p>
            </div>
            </div>
            <div className={css.masterCard}>
              <Image
                  src="/images/boy3D.webp"
                  alt="Barbershop"
                  width={600}
              height={338}
              className={css.masterImageD}
              />
          <Image
                  src="/images/boy3.webp"
                  alt="Barbershop"
                  width={321}
            height={361}
            className={css.masterImage}
          />
           <div className={css.overlay}></div>

<div className={css.info}>
  <h3 className={css.subtitle}>Сергій</h3>
  <p className={css.text}>Майстер</p>
              </div>
              </div>
          </div>  
          </div>           
      </section>
    </>
  )
}