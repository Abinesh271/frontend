import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";

import "./Project.css";

const Project = () => {
  const MENU = [
    {
      id: 1,
      title: "Meals",
      category: "Meals",
      price: 100,
      desc: "sambar",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBSO78QwsmVMRpZWApWHJBxHsjsyf8amzPCg&s",
    },
    {
      id: 2,
      title: "idly",
      category: "idly",
      price: 50,
      desc: "Typically served hot with coconut chutney, spicy potato filling (masala), or vegetable kurma",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnb-lKVAuwlpsdjWGrrjiFymNIQdKCeflFpg&s",
    },
    {
      id: 3,
      title: "Dosa",
      category: "Dosa",
      price: 50,
      desc: "Typically served hot with coconut chutney, spicy potato filling (masala), or vegetable kurma",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQp5t85ZQE9Vg16vjoKdUgsa71srbrBjskRIg&s",
    },
   
    {
      id: 4,
      title: "Ghee Roast",
      category: "Dosa",
      price: 100,
      desc: "Typically served hot with coconut chutney, spicy potato filling (masala), or vegetable kurma",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQp5t85ZQE9Vg16vjoKdUgsa71srbrBjskRIg&s",
    },
     {
      id: 5,
      title: "Shawarma",
      category: "Shawarma",
      price: 200,
      desc: " spicy, creamy  mayonnaise",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkho3ugxw-oP-KYH3-PWkuqVK5BQSrQUVFqQ&s",
    },
    {
      id: 6,
      title: "Shawarma",
      category: "Shawarma",
      price: 150,
      desc: " Mexican Shawarma spicy, creamy Mexican mayonnaise",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkho3ugxw-oP-KYH3-PWkuqVK5BQSrQUVFqQ&s",
    },
    {
      id: 7,
      title: "Pepperoni Pizza",
      category: "Pizza",
      price: 399,
      desc: "Loaded pepperoni",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDo11mjZvgfKdWKSGGctymVsZiLEIPkoINWQ&s",
    },
    {
      id: 8,
      title: "Veg Burger",
      category: "Burgers",
      price: 149,
      desc: "Crispy veg patty",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRk5PygqkcKt-C8sLmGAaBT13I8VjSysDGtUg&s",
    },
    {
      id: 9,
      title: "Chicken Burger",
      category: "Burgers",
      price: 199,
      desc: "Juicy grilled chicken",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOE4LYLSUaRXG8xLj_JL9imyu4ICB_DJL9iA&s",
    },
    {
      id: 10,
      title: "Paneer Butter Masala",
      category: "Indian",
      price: 259,
      desc: "Creamy tomato gravy",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSX3kRCazu3iCdvfU5IjFEMphk0SQWuMoOF1Q&s",
    },
    {
      id: 11,
      title: "Naan (2 pcs)",
      category: "Indian",
      price: 79,
      desc: "Fluffy butter naan",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRF14CMruzjIbtnMmZBuUfxXH_KWxmlOf_4gQ&s",
    },
    {
      id: 12,
      title: "Caesar Salad",
      category: "Salads",
      price: 149,
      desc: "Romaine, croutons, dressing",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWERHN98rKkFD4HNgTW_QNM6phu6DSnv7gvQ&s",
    },
    {
      id: 13,
      title: "French Fries",
      category: "Sides",
      price: 99,
      desc: "Crispy salted fries",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmTUu7aCGYv9PYLmO1xG259rm6RbSMzWFavA&s",
    },
    {
      id: 14,
      title: "Chocolate Shake",
      category: "Beverages",
      price: 129,
      desc: "Rich chocolate milkshake",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSG5sWfEb7NfoqXY2A4EFLcQNhpJFdoc3jjZQ&s",
    },
    {
      id: 15,
      title: "Ice Cream",
      category: "Icecream",
      price: 100,
      desc: "Strawberry",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQdgM_VwsAM6FCz7N8upBXJHmb93IRC2yDBA&s",
    },
    {
      id: 16,
      title: "Ice Cream",
      category: "Icecream",
      price: 100,
      desc: "Chocolate",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFXgxZMfw2taINswxHDqbYOJMAnGUKrWqE8w&s",
    },
    {
      id: 17,
      title: "Ice Cream",
      category: "Icecream",
      price: 100,
      desc: "Blackberry",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmCLFB8TdJLwS4DZOpRi6J0cqFr1sh0aICWQ&s",
    },
    {
      id: 18,
      title: "Veg Sandwich",
      category: "Sandwich",
      price: 149,
      desc: "Fresh veg sandwich",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1in2WcE-1lG_M1_5F7pN8MolaFdxYo2Cvtw&s",
    },
    {
      
      id: 19,
      title: "Chicken Sandwich",
      category: "Sandwich",
      price: 199,
      desc: "Juicy grilled chicken",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQ-N-65TEyk6sYF1j7a3qAarBlrWwagiTgHRg9U3nniQ&s",
    },
    {
      id: 20,
      title: "Grill Chicken",
      category: "Grill",
      price: 500,
      desc: "Spicy grilled chicken",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpA0MVQl9zgiy9M9lP0GbNUf_YHj_s-I2V1Q&s",
    },
  ];

  const [cart, setCart] = useState({});
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const formatINR = (n) => `₹${n}`;

  const categories = useMemo(
    () => ["All", ...new Set(MENU.map(({ category }) => category))],
    []
  );

  const filteredMenu = useMemo(() => {
    let items = MENU.filter(
      ({ category }) => activeCategory === "All" || category === activeCategory
    );

    if (search.trim()) {
      const q = search.toLowerCase();
      items = items.filter(({ title, desc }) =>
        `${title} ${desc}`.toLowerCase().includes(q)
      );
    }
    return items;
  }, [activeCategory, search]);

  const addToCart = (id) => {
    const item = MENU.find(({ id: itemId }) => itemId === id);
    setCart((prev) => ({
      ...prev,
      [id]: prev[id]
        ? { ...prev[id], qty: prev[id].qty + 1 }
        : { ...item, qty: 1 },
    }));
  };

  const changeQty = (id, qty) =>
    setCart((prev) => {
      if (qty <= 0) {
        const { [id]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [id]: { ...prev[id], qty } };
    });

  const removeFromCart = (id) =>
    setCart(({ [id]: _, ...rest }) => rest);

  const cartKeys = Object.keys(cart);
  const totalAmount = cartKeys.reduce(
    (sum, key) => sum + cart[key].price * cart[key].qty,
    0
  );
  const totalCount = cartKeys.reduce((sum, key) => sum + cart[key].qty, 0);

  const handleCheckout = () => {
  if (!cartKeys.length) {
    alert("Your cart is empty.");
    return;
  }

  if (!address.trim()) {
    alert("Please enter your delivery address.");
    return;
  }

  if (!phone.trim() || phone.length < 10) {
    alert("Please enter a valid phone number.");
    return;
  }

  alert(
    `Order placed successfully!\n\nAddress: ${address}\nPhone: ${phone}`
  );

  setCart({});
  setAddress("");
  setPhone("");
};


  const navigate = useNavigate();
  const [address, setAddress] = useState("");
const [phone, setPhone] = useState("");



  return (
    <div className="container">
      <header>
        <div className="brand">
          <div className="logo">FN</div>
          <div>
            <div style={{ fontWeight: 700 }}>Food Now</div>
            <div className="small-muted">Fast & Fresh • Your city</div>
          </div>
        </div>
        <div className="nav-actions">
          <div className="badge"> 20-30 min</div>
         <button className="btn-login" onClick={() => navigate("/login")}>
  Login
</button>

          <button className="btn-cart btn-primary">Cart ({totalCount})</button>
        </div>
      </header>

      <section className="hero">
        <div className="hero-card">
          <div style={{ flex: 1 }}>
            <h1 style={{ fontSize: 20, marginBottom: 6 }}>
              Order your favourite food
            </h1>
            <p className="small muted">
              Explore a wide variety of dishes from local restaurants.
            </p>
          </div>
          <div style={{ minWidth: 320 }}>
            <div className="search">
              <input
                className="input"
                placeholder="Search for dishes favourite restaurants"
                value={search}
                onChange={({ target: { value } }) => setSearch(value)}
              />
              <button className="btn" onClick={() => setSearch("")}>✕</button>
            </div>
          </div>
        </div>
      </section>

      <main className="main">
        <section className="menu">
          <div className="categories">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`cat ${cat === activeCategory ? "active" : ""}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid">
            {filteredMenu.length === 0 ? (
              <div className="muted">No items found</div>
            ) : (
              filteredMenu.map(({ id, title, desc, price, img }) => (
                <div key={id} className="card">
                  <div
                    className="thumb"
                    style={{ backgroundImage: `url(${img})` }}
                  />
                  <div className="item-info">
                    <div className="item-title">{title}</div>
                    <div className="small muted">{desc}</div>
                    <div className="price-row">
                      <div className="price">{formatINR(price)}</div>
                      <button className="btn" onClick={() => addToCart(id)}>
                        Add
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        <aside className="cart">
          <h3>Cart</h3>
          <div className="cart-list">
            {!cartKeys.length ? (
              <div className="muted">Your cart is empty</div>
            ) : (
              cartKeys.map((key) => {
                const { id, title, price, qty } = cart[key];
                return (
                  <div key={key} className="cart-item">
                    <div>
                      <strong>{title}</strong>
                      <div className="small muted">
                        {formatINR(price)} x {qty}
                      </div>
                    </div>
                    <div className="qty gap-6">
                      <button className="btn" onClick={() => changeQty(id, qty - 1)}>-</button>
                      <button className="btn" onClick={() => changeQty(id, qty + 1)}>+</button>
                      <button className="btn" onClick={() => removeFromCart(id)}>Remove</button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        <div className="checkout">
  <div className="checkout-details">
    <input
      className="input"
      type="text"
      placeholder="Delivery Address"
      value={address}
      onChange={(e) => setAddress(e.target.value)}
    />

    <input
      className="input"
      type="tel"
      placeholder="Phone Number"
      value={phone}
      onChange={(e) => setPhone(e.target.value)}
    />
  </div>

  <div className="small muted">
    Total: <strong>{formatINR(totalAmount)}</strong>
  </div>

  <button className="btn btn-primary" onClick={handleCheckout}>
    Checkout
  </button>
</div>

        </aside>
      </main>
    </div>
    
  );
};

export default Project;