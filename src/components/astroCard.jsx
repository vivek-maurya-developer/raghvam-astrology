import "./astroCard.css";

function AstroCard({ title, description }) {
  return (
    
    <div className="astro-card">
      <h2 className="astro-card-title">{title}</h2>

      <p className="astro-card-desc">{description}</p>
    </div>
  );
}

export default AstroCard;
