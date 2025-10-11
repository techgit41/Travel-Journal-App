import "./css/MainContent.css";
import data from "./data";
import locationIcon from "../icons/location.svg";

export default function MainContent() {
  const dataElements = data.map((item) => {
    return (
      <div className="main-content" key={item.id}>
        <img src={item.imageUrl} alt={item.title} />
        <div className="main-content-text">
          <div className="location">
            <a href={item.googleMapsUrl} target="_blank" rel="noreferrer">
              <img src={locationIcon} alt="location" />
              {item.location}
            </a>
          </div>
          <div className="main-content-text">
            <h3 className="title">{item.title}</h3>
            <p className="country">{item.location}</p>
            <p className="date">
              {item.startDate} - {item.endDate}
            </p>
            <small className="description">{item.description}</small>
          </div>
        </div>
      </div>
    );
  });

  return <>{dataElements}</>;
}
