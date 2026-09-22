import { Link } from "react-router-dom";
import TiltCard from "./TiltCard.jsx";

export default function ServiceCard({ service, index = 0 }) {
  return (
    <TiltCard max={5}>
      <div className="card">
        <div className="card-img">
          <img src={service.image} alt={service.name} loading="lazy" style={{ aspectRatio: "16/8", objectFit: "cover" }} />
        </div>
        <div className="card-body">
          <h3>{service.name}</h3>
          <p>{service.description}</p>
          <div className="price">
            {service.price} <small>{service.per}</small>
          </div>
          <ul className="feat">
            {service.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <Link className="btn btn-primary" to="/booking" state={{ serviceSlug: service.slug }}>
            Book this
          </Link>
        </div>
      </div>
    </TiltCard>
  );
}