import "./introduction.css";
import One from "../../assets/Images/carousel/One.jpg";

function Introduction() {
  return (
    <section className="intro">
      <div className="intro-container">

        {/* LEFT IMAGE */}
        <div className="intro-image">
          <img src={One} alt="Astrology Expert" />
        </div>

        {/* RIGHT CONTENT */}
        <div className="intro-content">

          <h1>
            Trusted Guidance <br />
            for a Better <span>Life & Future</span>
          </h1>

          <p>
            Astrology is an ancient science that reveals the connection between human life and cosmic energies.
             By studying planetary movements and birth charts, astrology helps us understand our destiny, 
             personality, and life path.
          </p>

          <p>
            Astrology is a divine science that helps us understand life,
            destiny, and the cosmic energies influencing our journey.
            With accurate predictions and deep analysis, we guide people
            towards clarity, success, and peace.
          </p>

          <p>
            Our approach combines ancient Vedic wisdom with modern
            interpretation, ensuring practical and meaningful solutions
            for career, marriage, health, and spiritual growth.
          </p>

          
        </div>

      </div>
    </section>
  );
}

export default Introduction;
