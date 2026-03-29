import Movie from "../Movie";
import Cart from "../Cart";
import Gadget from "../Gadget";

let cart: Cart;

beforeEach(() => {
  cart = new Cart();
  cart.add(
    new Movie(
      1,
      "Inception",
      2010,
      "USA",
      "Your mind is a crime scene",
      "fantasy",
      148,
      500,
    ),
  );
  cart.add(
    new Movie(
      2,
      "Avengers",
      2012,
      "USA",
      "Avengers Assemble",
      "fantasy",
      120,
      355,
    ),
  );
  cart.add(
    new Gadget(
      3,
      "Samsung",
      55000,
      true
    ),
  );
   cart.add(
    new Gadget(
      3,
      "Samsung",
      55000,
      true
    ),
  );
});

test ("add(), item.isMultiple === true",() => {
  cart.add(new Gadget(
      3,
      "Samsung",
      55000,
      true
    ))

  expect(cart.items[2]).toEqual({
    amount: 3,
      item: {
      id: 3,
      name: "Samsung",
      price: 55000,
      isMultiple: true
      }
    },
  )})



test("totalNoDiscount()", () => {
  const total = cart.totalNoDiscount();
  expect(total).toBe(110855);
});

test("totalWithDiscount()", () => {
  const total = cart.totalWithDiscount(20);
  expect(total).toBe(88684);
});

test("deleteItem()", () => {
  cart.deleteItem(2);
  expect(cart.items).toEqual([
    {
      item: {
        id: 1,
        name: "Inception",
        year: 2010,
        country: "USA",
        slogan: "Your mind is a crime scene",
        genre: "fantasy",
        duration: 148,
        price: 500,
        isMultiple: false,
      },
      amount: 1,
    },
    {
      item: {
        id: 3,
       name: "Samsung",
      price: 55000,
      isMultiple: true
    },
    amount: 2,
  }
    
  ]);
});


test("decrease() item that is not added", () => {
  cart.decrease(4);
  expect(cart.items).toEqual([
    {
      item: {
        id: 1,
        name: "Inception",
        year: 2010,
        country: "USA",
        slogan: "Your mind is a crime scene",
        genre: "fantasy",
        duration: 148,
        price: 500,
        isMultiple: false,
      },
      amount: 1,
    },
    {  item: {
      id: 2,
      name: "Avengers",
      year: 2012,
      country: "USA",
      slogan: "Avengers Assemble",
      genre: "fantasy",
      duration: 120,
      price: 355,
      isMultiple: false
    },
    amount: 1
  },
    {
      item: {
        id: 3,
       name: "Samsung",
      price: 55000,
      isMultiple: true
    },
    amount: 2,
  }
    
  ]);
});


test("decrease() !added.item.isMultiple", () => {
  cart.decrease(1);
  expect(cart.items).toEqual([
    {  item: {
      id: 2,
      name: "Avengers",
      year: 2012,
      country: "USA",
      slogan: "Avengers Assemble",
      genre: "fantasy",
      duration: 120,
      price: 355,
      isMultiple: false
    },
    amount: 1
  },
    {
      item: {
        id: 3,
       name: "Samsung",
      price: 55000,
      isMultiple: true
    },
    amount: 2,
  }
    
  ]);
});


test("decrease() added.item.isMultiple", () => {
  cart.decrease(3);
  expect(cart.items).toEqual([
     {
      item: {
        id: 1,
        name: "Inception",
        year: 2010,
        country: "USA",
        slogan: "Your mind is a crime scene",
        genre: "fantasy",
        duration: 148,
        price: 500,
        isMultiple: false,
      },
      amount: 1,
    },
    {  item: {
      id: 2,
      name: "Avengers",
      year: 2012,
      country: "USA",
      slogan: "Avengers Assemble",
      genre: "fantasy",
      duration: 120,
      price: 355,
      isMultiple: false
    },
    amount: 1
  },
 
    {
      item: {
        id: 3,
       name: "Samsung",
      price: 55000,
      isMultiple: true
    },
    amount: 1,
  }
    
  ]);
});

test("decrease() line 55", () => {
  const cart2 = new Cart();
  const gadget = new Gadget(3, "Samsung", 55000, true);

  cart2.add(gadget); 
  cart2.add(gadget); 

  cart2.decrease(3); 
  expect(cart2.items[0].amount).toBe(1);

  cart2.decrease(3); 
  expect(cart2.items.length).toBe(0);
});


