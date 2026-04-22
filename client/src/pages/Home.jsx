import { useAuthContext } from "../context/AuthContext";
import SectionBanner from "../components/SectionBanner";
import Caruseltrend from "../components/Caruseltrend";
import Allmuvies from "../components/Allmuvies";
import Goup from "../components/Goup";
import Footer from "../components/Footer";
import "../css/home.css";

function Home() {
  const { movies, carusel, currentPage, setCurrentPage, loads } =
    useAuthContext();

  return (
    <>
      <SectionBanner />
      <Caruseltrend carusel={carusel} />
      <Allmuvies
        movies={movies}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        loads={loads}
      />
      <Goup />
      <Footer />
    </>
  );
}

export default Home;
