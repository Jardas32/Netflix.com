import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";
import "../css/comments.css";

function Comments() {
  const { id } = useParams();
  const {
    comments,
    setComments,
    formComments,
    setFormComments,
    openComments,
    setOpenComments,
    navigate,
    user,
  } = useAuthContext();
  const [visibReviews, setVisibReviews] = useState(5);
  const [showStatus, setShowStatus] = useState(false);

  // getComments
  const getComments = async () => {
    try {
      const res = await fetch(`http://localhost:5000/all/comments/${id}`);
      const dataReviews = await res.json();
      if (res.ok) {
        setComments(dataReviews.reverse());
      }
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    // getComments();
  }, []);

  // addComments
  const handleAddReviews = async (e) => {
    e.preventDefault();

    if (!formComments.username || !formComments.message) {
      alert("Заполните все поля!");
    }

    try {
      const res = await fetch(`http://localhost:5000/add/comments`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          movie_id: id,
          message: formComments.message,
          username: formComments.username,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        getComments();
        setFormComments({
          movie_id: "",
          message: "",
          username: "",
        });
        setTimeout(() => {
          setOpenComments(false);
        }, 1000);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const handleReviewsPlus = () => {
    setVisibReviews((prev) => prev + 5);
  };

  const handleOpenComments = () => {
    if (!user) {
      setShowStatus(true);
      setOpenComments(false);
      setTimeout(() => {
        navigate("/login");
      }, 1500);
      return;
    }
    setOpenComments((prev) => !prev);
  };

  return (
    <div className="wrapper-block-reviews">
      <h4 className="text-reviews">Комментарий</h4>
      <div className="wrapper-reviews">
        <div className="wrapper-open-message">
          <button
            onClick={() => handleOpenComments()}
            className="btn-open-new-reviews"
          >
            Добавить коментарий
          </button>
          {showStatus && (
            <p className="text-satatus">Вы должны войти в аккаунт!</p>
          )}
        </div>
        {openComments && (
          <div className="wrapper-new-reviews">
            <form
              onSubmit={(e) => handleAddReviews(e)}
              className="form-reviews"
            >
              <textarea
                value={formComments.message}
                onChange={(e) =>
                  setFormComments((prev) => ({
                    ...prev,
                    message: e.target.value,
                  }))
                }
                rows={4}
                placeholder="Ваш комментарий"
              ></textarea>
              <div className="wrapper-btn-name">
                <input
                  value={formComments.username}
                  onChange={(e) =>
                    setFormComments((prev) => ({
                      ...prev,
                      username: e.target.value,
                    }))
                  }
                  type="text"
                  placeholder="Ваше имя"
                />
                <input type="submit" value="Добавить" />
              </div>
            </form>
          </div>
        )}
        <ul className="list-reviews">
          {comments.slice(0, visibReviews).map((comment) => (
            <li key={comment.id} className="reviews">
              <div className="wrapper-name-date">
                <h3 className="name-reviews">{comment.username}</h3>
                <div className="wrapper-data">
                  <span className="data-reviews">
                    {new Date(comment.data_time).toLocaleDateString()}
                  </span>
                  <span>
                    {new Date(comment.data_time).toLocaleTimeString()}
                  </span>
                </div>
              </div>
              <p className="message-reviews">{comment.message}</p>
            </li>
          ))}
        </ul>
      </div>
      {comments.length === 0 && (
        <p className="text-comments-empty">Комментариев нет</p>
      )}
      {comments.length > visibReviews && (
        <div className="wrapper-btn-show">
          {comments.length > visibReviews && (
            <button
              onClick={() => handleReviewsPlus()}
              className="btn-show-reviews"
            >
              Показать ещё
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default Comments;
