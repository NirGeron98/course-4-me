const ANONYMOUS_NAME = "משתמש אנונימי";

const idOf = (user) => (user == null ? null : String(user._id || user));

// Shapes a lean review for the response. On anonymous reviews the author's id
// is sent only to the author, who needs it to edit or delete the review.
// Anyone else could match that id to the author's named reviews.
const hideAnonymousAuthor = (review, viewerId) => {
  if (!review || !review.isAnonymous || !review.user) return review;
  const authorId = idOf(review.user);
  const isAuthor = viewerId != null && authorId === String(viewerId);
  return {
    ...review,
    user: isAuthor
      ? { _id: authorId, fullName: ANONYMOUS_NAME }
      : { fullName: ANONYMOUS_NAME },
  };
};

module.exports = { hideAnonymousAuthor };
