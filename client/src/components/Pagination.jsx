import "../css/pagination.css";

function Pagination({
  prevPage,
  nextPage,
  totalPages,
  currentPage,
  itemsPrePage,
  movies,
}) {
  return (
    <>
      {movies.length > itemsPrePage && (
        <div className="wrapper-pagination">
          {currentPage > 1 && (
            <button onClick={prevPage} className="btn-prev">
              <span className="arrow-pagin"></span>
              <span className="arrow-pagin"></span>
            </button>
          )}

          <div className="wrapper-stranica">
            <span>{currentPage}</span>
            из
            <span>{totalPages}</span>
          </div>

          {currentPage < totalPages && (
            <button onClick={nextPage} className="btn-next">
              <span className="arrow-pagin"></span>
              <span className="arrow-pagin"></span>
            </button>
          )}
        </div>
      )}
    </>
  );
}

export default Pagination;
