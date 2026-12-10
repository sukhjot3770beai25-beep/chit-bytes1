/* =====================================================
   Menu.jsx  —  ONE RESTAURANT'S MENU 🍕
   -----------------------------------------------------
   ONE PAGE FOR ALL 8 RESTAURANTS!
   restaurant.html?id=pizza-point  ->  restaurantId = "pizza-point"
   FIND RESTAURANT IN ARRAY -> SHOW ITS MENU.

   useState:   which dish just got added (for "ADDED ✓")
   useContext: cart, addToCart, goTo
   IMAGES THROUGH ARRAY: restaurant.menu.map()
   ===================================================== */

function Menu(props) {
  const { cart, addToCart, goTo } = useContext(AppContext);
  const [justAdded, setJustAdded] = useState("");

  // FIND THE RESTAURANT WITH THIS id
  let restaurant = RESTAURANTS.find(function (r) {
    return r.id == props.restaurantId;
  });

  // WRONG id? SHOW MESSAGE.
  if (restaurant == undefined) {
    return (
      <div className="empty-cart">
        <div className="empty-icon">🦴</div>
        <h3>Restaurant not found</h3>
        <a onClick={function () { goTo("home.html"); }}>Back to home</a>
      </div>
    );
  }

  function whenAddClicked(food) {
    addToCart(food, restaurant.name);
    setJustAdded(food.name);
    setTimeout(function () {
      setJustAdded("");                   // 1.2 SEC LATER BUTTON SAY "ADD" AGAIN
    }, 1200);
  }

  // FOR RED BAR AT BOTTOM
  let items = 0;
  let money = 0;
  for (let i = 0; i < cart.length; i++) {
    items = items + cart[i].qty;
    money = money + cart[i].price * cart[i].qty;
  }

  return (
    <div>
      <section className="restaurant-banner">
        <img src={restaurant.image} alt={restaurant.name} />
        <div className="restaurant-banner-info">
          <h1>{restaurant.name}</h1>
          <p>{restaurant.cuisines}</p>
          <p>{restaurant.area}, Patiala</p>
          <p>{restaurant.time} · {restaurant.cost} for two</p>
          <span className="rating-badge">★ {restaurant.rating}</span>
        </div>
      </section>

      <section className="menu-wrap">
        <h2>Menu</h2>

        {restaurant.menu.map(function (food) {
          let added = justAdded == food.name;

          return (
            <div className="menu-item" key={food.name}>
              <div className="menu-item-left">
                <h4><span className={food.veg ? "veg-dot" : "veg-dot nonveg"}></span>{food.name}</h4>
                <div className="price">₹{food.price}</div>
                <div className="desc">{food.desc}</div>
              </div>
              <div className="menu-item-right">
                <img src={food.image} alt={food.name} />
                <button
                  className={added ? "add-btn added" : "add-btn"}
                  onClick={function () { whenAddClicked(food); }}
                >
                  {added ? "ADDED ✓" : "ADD"}
                </button>
              </div>
            </div>
          );
        })}
      </section>

      {/* RED BAR ONLY WHEN CART HAVE FOOD */}
      {items > 0 && (
        <a className="floating-cart-bar show" onClick={function () { goTo("cart.html"); }}>
          {items} item(s) · ₹{money} <span>|</span> View Cart →
        </a>
      )}
    </div>
  );
}
