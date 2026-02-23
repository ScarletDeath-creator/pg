import './Card.css';


const Card = ({ title, children }) => (
  <div className="card">
    <h3>{title}</h3>
    <div className="mutex">{children}</div>
  </div>
);

export default Card;




