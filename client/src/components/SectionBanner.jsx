import { useState, useEffect } from "react";
import Header from "./Header";
import "../css/sectionbanner.css";

function SectionBanner() {
  const [textDown, setTextDown] = useState(false);

  useEffect(() => {
    const scrollDown = () => {
      if (window.scrollY > 80) {
        setTextDown(true);
      } else {
        setTextDown(false);
      }
    };

    window.addEventListener("scroll", scrollDown);

    return () => {
      window.removeEventListener("scroll", scrollDown);
    };
  }, []);

  return (
    <div className="wrapper-section">
      <Header />
      <p className={`${!textDown ? "text-banner" : "text-banner active"}`}>
        Фильмы, сериалы <br /> и многое другое без <br /> ограничений
      </p>
      <div className="wrapper-curve">
        <div className="curve"></div>
      </div>
    </div>
  );
}

export default SectionBanner;
