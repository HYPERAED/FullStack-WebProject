import { useState } from "react";
import "./ShowAllButton.css";

function ShowAllButton({ numberToShow, totalItems, setVisibleItems, label }) {
  const [isExpanded, setIsExpanded] = useState(false);

  function toggle() { // Toggle between showing all items and showing less
    if (isExpanded) {
      setVisibleItems(numberToShow);     // show less
    } else {
      setVisibleItems(totalItems);       // show all
    }
    setIsExpanded(!isExpanded);
  }

  return (
    <div className="view-all-container">
      <button className="view-all-btn" onClick={toggle}>
        {isExpanded ? `View Less ${label}` : `View All ${label}`}
      </button>
    </div>
  );
}

export default ShowAllButton;
