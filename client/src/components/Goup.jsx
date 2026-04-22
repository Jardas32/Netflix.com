import { useState, useEffect } from "react";
import "../css/goup.css";

function Goup() {
  const [visibleGoup, setVisibleGoup] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 1200) {
        setVisibleGoup(true);
      } else {
        setVisibleGoup(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const goupScroll = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {visibleGoup && (
        <div onClick={goupScroll} className="wrapper-goup">
          <span className="arrows"></span>
          <span className="arrows"></span>
          <span className="arrows"></span>
        </div>
      )}
    </>
  );
}

export default Goup;
