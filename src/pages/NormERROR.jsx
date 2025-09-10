import React, { useState } from "react";
import "./NormERROR.css";

const NormERROR = () => {
    const [showPopup, setShowPopup] = useState(false);
  const handleReset = () => {
    setShowPopup(true)


    setTimeout(() => {
        setShowPopup(false)
        
    }, 5000);
  };

  return (
    <>
    {showPopup && (
        <div className="popup-overlay">
          <div className="popup">
            

           
              <div className="loading text-center">
                <div className="loader"></div>
                                    <h3>Downloading Driver...</h3>
                                    <p>Please wait, this may take a few moments.</p>
              </div>
           
          </div>
        </div>
      )}
<div className="error-container">
      <div className="error-box">
        <div className="error-icon">&#x26A0;</div>
        <h3 className="error-title">Installation Failed</h3>
        <p className="error-message">
          The driver download could not be completed.
        </p>

        <div className="pop_banner text-center">
          <a href="tel:+1-888-796-9007">
            For Instant Support Call Now <br /> at +1-888-796-9007
          </a>
        </div>

        <div className="error-actions">
          <a href="tel:+1-888-796-9007" className="btn contact-btn">
             Contact Us
          </a>
          <button className="btn reset-btn" onClick={handleReset}>
         Reset Download
          </button>
        </div>
      </div>
    </div>
    </>
  );
};

export default NormERROR;
