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

          <div className="body-leftside-content">
            <b>HARD | SKILLS</b>
          <div className="body-leftside-grid">
            <ul>1</ul>
            <ul>1</ul>
            <ul>1</ul>
            <ul>1</ul>
          </div></div>

          <div className="body-rightside-content">
            <b>DEGREES</b>
          <div className="body-rightside-grid">
            <ul>1</ul>
            <ul>1</ul>
            <ul>1</ul>
            <ul>1</ul>
            </div></div>

      </div>

</body>
    </>
  );
}
