import { Link } from "react-router-dom";

function SportCard({ title, description, image, link }) {
  return (
    <div className="sport-card">
      <img src={image} alt={title} />

      <div className="sport-card-content">
        <h3>{title}</h3>
        <p>{description}</p>

        <Link to={link} className="sport-card-link">
          EXPLORE SPORT
        </Link>
      </div>
    </div>
  );
}

export default SportCard;