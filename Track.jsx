/* =====================================================
   Track.jsx  —  TRACK ORDER PAGE 🛵
   -----------------------------------------------------
   ⭐ MAIN TOPIC: PROMISE ⭐  (inside useEffect)

   PROMISE = "ME PROMISE ME DO THIS THING LATER."
     resolve()  -> PROMISE KEPT 👍  -> next .then() runs
     reject()   -> PROMISE BROKEN 👎 -> jump to .catch()

   CHAIN:  checkOrder()       is there an order?
             .then(step 1)    Order placed
             .then(step 2)    Cooking
             .then(step 3)    Out for delivery
             .then(step 4)    Delivered
             .catch(error)    something went wrong

   useState:   step, title, secondsLeft, error
   useEffect:  start the promise chain + countdown when page open
   useRef:     keep the countdown timer id (to stop it later)
   useContext: get the order
   ===================================================== */


/* ---------- PROMISE #1: IS THERE EVEN AN ORDER? ---------- */

function checkOrder(order) {
  return new Promise(function (resolve, reject) {
    if (order == null) {
      reject("No order found. Caveman must order food first! 🍖");
    } else {
      resolve(order);
    }
  });
}


/* ---------- PROMISE #2: WAIT SOME SECONDS, THEN resolve() ---------- */

function waitSeconds(seconds) {
  return new Promise(function (resolve) {
    setTimeout(function () {
      resolve();                          // TIME UP! NEXT .then() CAN GO.
    }, seconds * 1000);
  });
}


const STEP_NAMES = ["Order Placed", "Preparing Food", "Out for Delivery", "Delivered"];
const FILL_WIDTH = [0, 0, 25, 50, 75];    // GREEN LINE LENGTH FOR EACH STEP


function Track() {
  const { order, goTo, showToast } = useContext(AppContext);

  const [step, setStep] = useState(0);              // 0 = nothing green yet
  const [title, setTitle] = useState("Finding your order...");
  const [secondsLeft, setSecondsLeft] = useState(13);
  const [error, setError] = useState("");

  const timerRef = useRef(null);                    // REMEMBER COUNTDOWN ID


  useEffect(function () {

    // COUNTDOWN: EVERY 1 SEC, ONE LESS
    function startCountdown() {
      timerRef.current = setInterval(function () {
        setSecondsLeft(function (old) {
          return old - 1;
        });
      }, 1000);
    }

    /* 🔥 THE PROMISE CHAIN 🔥 */
    checkOrder(order)
      .then(function () {
        startCountdown();
        return waitSeconds(1);
      })
      .then(function () {
        setStep(1);
        setTitle("Order placed ✅");
        return waitSeconds(3);
      })
      .then(function () {
        setStep(2);
        setTitle("Chef is cooking your food 🔥");
        return waitSeconds(4);
      })
      .then(function () {
        setStep(3);
        setTitle("Out for delivery 🛵");
        return waitSeconds(5);
      })
      .then(function () {
        setStep(4);
        setTitle("Delivered! Enjoy your food 🍗");
        clearInterval(timerRef.current);
        showToast("Food arrive. Caveman happy! 🍖");
      })
      .catch(function (message) {
        setTitle("Oops! 🦴");
        setError(message);                // PROMISE BROKEN -> SHOW ERROR
      });

    // LEAVE PAGE -> STOP COUNTDOWN
    return function () {
      clearInterval(timerRef.current);
    };
  }, []);


  /* ---------- NO ORDER (reject) ---------- */
  if (error != "") {
    return (
      <section className="track-page">
        <h1>{title}</h1>
        <p className="eta">{error}</p>
        <a className="go-home-btn" style={{ display: "inline-block" }} onClick={function () { goTo("home.html"); }}>
          Order some food
        </a>
      </section>
    );
  }

  /* ---------- ETA TEXT ---------- */
  let eta = "Please wait";
  if (step == 4) {
    eta = "Delivered. Enjoy! 😋";
  } else if (step > 0 || secondsLeft < 13) {
    eta = "Arriving in " + Math.max(secondsLeft, 1) + " sec";
  }

  return (
    <section className="track-page">
      <h1>{title}</h1>
      <p className="eta">{eta}</p>

      <div className="progress-track">
        <div className="progress-fill" style={{ width: FILL_WIDTH[step] + "%" }}></div>

        {/* STEPS FROM AN ARRAY. STEP NUMBER <= step ? GREEN */}
        {STEP_NAMES.map(function (name, i) {
          return (
            <div className={i + 1 <= step ? "progress-step active" : "progress-step"} key={name}>
              <div className="dot">{i + 1}</div>
              <p>{name}</p>
            </div>
          );
        })}
      </div>

      {/* RIDER SHOW UP FROM STEP 3 */}
      {step >= 3 && (
        <div className="rider-card">
          <img src="https://placehold.co/100x100/e23744/ffffff?text=🛵" alt="Delivery partner" />
          <div>
            <h4>Gagan is your delivery partner</h4>
            <p>Contact: +91 98xxxxxx21 · Vehicle: Bike PB-11</p>
          </div>
        </div>
      )}

      {order != null && (
        <div className="track-order-summary">
          <h4>Your order</h4>
          {order.items.map(function (food) {
            return (
              <p key={food.restaurant + food.name}>
                {food.qty} x {food.name} ({food.restaurant}) <span>₹{food.price * food.qty}</span>
              </p>
            );
          })}
          <p className="summary-total">Total paid: ₹{order.total}</p>
          <p className="summary-time">Ordered at {order.time}</p>
        </div>
      )}
    </section>
  );
}
