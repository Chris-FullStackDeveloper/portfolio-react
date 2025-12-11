import Image from "next/image";
import "./homepage.css";

export default function Home() {
  return (
    <>
<body className="background-image">

      <div className="navbar-container">

        <div className="navbar">
          <ul>
        <div className="navbar-logo">
        </div>
          </ul>
          <ul className="navbar-item"><div className="ul-decoration">Home</div></ul>
          <ul className="navbar-item"><div className="ul-decoration">Contatti</div></ul>
          <ul className="navbar-item"><div className="ul-decoration">Progetti</div></ul>
        </div>
      </div>

      <div className="center-body-content">
        <section className="name-decoration">
          <h1 className="text-4xl font-bold">Christian Braccio</h1>
        </section>
      </div>

      <div className="body-container">
        <section className="body-elements">
          <p className="text: bold;">HARD | SKILLS</p>
          <p>DEGREES</p>
        </section>
      </div>

</body>
    </>
  );
}
