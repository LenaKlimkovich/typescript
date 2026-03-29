import Movie from "../Movie";
import Cart from "../Cart";

test("Movie created", () => {
  const movie = new Movie(
    1,
    "Inception",
    2010,
    "USA",
    "Your mind is a crime scene",
    "fantasy",
    148,
    500,
    false
  );

  expect(movie.name).toBe("Inception");
});

test("Movie can be added to the cart", () => {
  const cart = new Cart();
  const movie = new Movie(
    2,
    "Avengers",
    2012,
    "USA",
    "Avengers Assemble",
    "fantasy",
    120,
    355,
    false
  );
  cart.add(movie);
  expect(cart.items).toEqual([
    { amount: 1,
      item: {
      id: 2,
      name: "Avengers",
      year: 2012,
      country: "USA",
      slogan: "Avengers Assemble",
      genre: "fantasy",
      duration: 120,
      price: 355,
      isMultiple: false
      }
    },
  ]);
});
