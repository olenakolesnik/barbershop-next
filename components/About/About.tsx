import css from "./About.module.css";


export default function About() {
  return (
    <section className={css.about} id="about">
      <div className="container">
        <h2 className={css.title}>Про нас</h2>

        <div className={css.content}>
          <p>
            Donec porta eros nulla, vel posuere metus bibendum a. Proin pretium
            accumsan dictum. Ut luctus, libero non interdum eleifend, est risus
            sollicitudin lectus, vitae aliquet velit justo at nulla. Integer
            porta tincidunt viverra. Quisque in magna fringilla, pulvinar ipsum
            vel, tincidunt augue. Proin at blandit arcu, in dapibus orci.
            Praesent suscipit efficitur est, vel semper velit ornare eget.
            Pellentesque commodo vel urna vel pellentesque. Etiam maximus
            lobortis vulputate. Phasellus egestas nisi mauris, eu sagittis ex
            pulvinar quis.
          </p>

          <p>
            Nulla nisl leo, feugiat sed sem quis, dignissim ultricies mi.
            Curabitur eu dui placerat, mattis erat quis, vulputate tellus.
            Fusce et nunc risus. Cras feugiat fermentum risus ac interdum. Duis
            ante velit, dictum vitae erat eu, venenatis convallis turpis. Ut
            finibus euismod nisl, sed tristique arcu elementum et. Quisque
            bibendum sollicitudin magna, eu molestie arcu ullamcorper at.
            Maecenas feugiat, dolor id efficitur lobortis, augue quam faucibus
            dui, vel dapibus enim ligula quis orci. Suspendisse vestibulum urna
            id eros pretium, vel dignissim augue malesuada.
          </p>
        </div>
      </div>
    </section>
  )
}