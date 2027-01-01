const test = require("node:test");
const assert = require("node:assert");
const { hideAnonymousAuthor } = require("../utils/reviewPrivacy");

const review = (isAnonymous, user = { _id: "author", fullName: "Dana" }) => ({
  _id: "r1",
  isAnonymous,
  user,
});

test("anonymous author is hidden from other users and signed-out visitors", () => {
  for (const viewer of ["someone-else", undefined, null]) {
    const result = JSON.stringify(hideAnonymousAuthor(review(true), viewer));
    assert.doesNotMatch(result, /author|Dana/);
  }
});

test("an unpopulated author id is hidden too", () => {
  const result = JSON.stringify(hideAnonymousAuthor(review(true, "author"), "x"));
  assert.doesNotMatch(result, /author/);
});

test("the author keeps their own id but not their name", () => {
  const { user } = hideAnonymousAuthor(review(true), "author");
  assert.equal(user._id, "author");
  assert.notEqual(user.fullName, "Dana");
});

test("named reviews and deleted users are unchanged", () => {
  assert.deepEqual(hideAnonymousAuthor(review(false), "x"), review(false));
  assert.equal(hideAnonymousAuthor(review(true, null), "x").user, null);
});
