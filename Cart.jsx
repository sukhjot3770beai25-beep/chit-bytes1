/* =====================================================
   Cart.jsx  —  CART PAGE 🛒
   -----------------------------------------------------
   useContext: cart, changeQty, removeFood, placeOrder, goTo
   map()    -> every food become one row
   reduce() -> add all prices into one total
   (filter() lives in context.jsx: removeFood, changeQty)
   ===================================================== */

const DELIVERY_FEE = 40;
const TAX_PERCENT = 5;

function Cart() {
  const { cart, changeQty, removeFood, placeOrder, goTo } = useContext(AppContext);

  // NO FOOD? SHOW SAD MESSAGE.
  if (cart.length == 0) {
    return (
      <section className="cart-page">
        <h1>Your Cart</h1>
        <div className="empty-cart">
          <div className="empty-icon">🍽️</div>
          <h3>Your cart is empty</h3>
          <p>Caveman hungry? Go hunt some food.</p>
          <a onClick={function () { goTo("home.html"); }}>Browse restaurants</a>
        </div>
      </section>
    );
  }

  // REDUCE: SQUASH ALL PRICES INTO ONE NUMBER
  let itemTotal = cart.reduce(function (sum, food) {
    return sum + food.price * food.qty;
  }, 0);

  let tax = Math.round(itemTotal * TAX_PERCENT / 100);
  let toPay = itemTotal + DELIVERY_FEE + tax;

  // ALL RESTAURANT NAMES, NO REPEAT
  let names = [];
  for (let i = 0; i < cart.length; i++) {
    if (names.includes(cart[i].restaurant) == false) {
      names.push(cart[i].restaurant);
    }
  }

  return (
    <section className="cart-page">
      <h1>Your Cart</h1>
      <div className="cart-restaurant-name">Ordering from <strong>{names.join(", ")}</strong></div>

      {/* MAP: EVERY FOOD BECOME ONE ROW */}
      {cart.map(function (food, index) {
        return (
          <div className="cart-item" key={food.restaurant + food.name}>
            <div className="cart-item-left">
              <img className="cart-thumb" src={food.image} alt={food.name} />
              <div>
                <span className={food.veg ? "veg-dot" : "veg-dot nonveg"}></span>
                <span className="cart-item-name">{food.name}</span>
                <div className="cart-item-from">from {food.restaurant}</div>
                <div className="cart-item-price">₹{food.price} x {food.qty} = ₹{food.price * food.qty}</div>
              </div>
            </div>
            <div className="cart-item-right">
              <div className="qty-control">
                <button onClick={function () { changeQty(index, -1); }}>−</button>
                <span>{food.qty}</span>
                <button onClick={function () { changeQty(index, 1); }}>+</button>
              </div>
              <button className="remove-btn" onClick={function () { removeFood(index); }}>Remove</button>
            </div>
          </div>
        );
      })}

      <div className="bill-summary">
        <div className="bill-row"><span>Item total</span><span>₹{itemTotal}</span></div>
        <div className="bill-row"><span>Delivery fee</span><span>₹{DELIVERY_FEE}</span></div>
        <div className="bill-row"><span>Taxes ({TAX_PERCENT}%)</span><span>₹{tax}</span></div>
        <div className="bill-row total"><span>To pay</span><span>₹{toPay}</span></div>
      </div>

      <button className="place-order-btn" onClick={function () { placeOrder(toPay); }}>
        Place Order · ₹{toPay}
      </button>
    </section>
  );
}
