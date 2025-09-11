import React from "react";
import "./SolutionsSection.css";

const solutions = [
  {
    title: "Instant Support for Laptops & Printers",
    img: "https://support-printers.netlify.app/img/photo-1521791136064-7986c2920216.jpeg",
    btn: "Contact us to Install & Setup",
  },
  {
    title: "How to Print, Scan & Fax",
    img: "https://support-printers.netlify.app/img/photo-1519389950473-47ba0277781c.jpeg",
    btn: "Contact us to Fix Printer",
  },
  {
    title: "Printer Offline or Job Stuck",
    img: "https://support-printers.netlify.app/img/photo-1522071820081-009f0129c71c.jpeg",
    btn: "Contact us for Printer Help",
  },
];

const SolutionsSection = () => {
  return (
    <section className="solutions-section">
      <h2>We Provide Solutions For</h2>
      <div className="solutions-grid">
        {solutions.map((item, idx) => (
          <div className="solution-card" key={idx}>
            <img src={item.img} alt={item.title} />
            <div className="solution-body">
              <p>{item.title}</p>
              <a href="tel:+1-888-796-9007" className="btn primary">{item.btn}</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SolutionsSection;
