import About from "../About/About";
import Advantages from "../Advantages/Advantages";
import css from "./AboutDesctop.module.css";

export default function AboutSection() {
  return (
    <section>
      <div className={css.container}>
        <div className={css.wrapper}>
          <About />
          <Advantages />
        </div>
      </div>
    </section>
  );
}