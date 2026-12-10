/* =====================================================
   context.jsx  —  THE BIG SHARED CAVE 🪨  (useContext)
   -----------------------------------------------------
   PROBLEM: MANY COMPONENTS NEED SAME THINGS.
     Header need cart count. Menu need addToCart. Cart need cart.
     Track need order. Every page need dark mode.
   SOLUTION: PUT THEM ALL IN ONE "CONTEXT".
     <AppProvider> HOLD THE THINGS.
     ANY COMPONENT SAY  useContext(AppContext)  AND GET THEM.
     NO NEED TO PASS PROPS DOWN, DOWN, DOWN.

   EVERY HTML PAGE START FRESH. SO THE CAVE READ localStorage
   WHEN PAGE OPEN, AND SAVE BACK WHEN SOMETHING CHANGE.
   THAT IS HOW CART TRAVEL FROM restaurant.html TO cart.html.

   HOOKS IN HERE:
     - createContext()  make the cave
     - useState()       remember cart, user, order, dark mode, toast
     - useEffect()      save to localStorage when things change,
                        put dark-mode class on <body>
   ===================================================== */

const AppContext = createContext();


/* ---------- HELPERS: READ / WRITE BROWSER CAVE (localStorage) ---------- */

function loadFromCave(key, emptyValue) {
  let text = localStorage.getItem(key);
  if (text == null) {
    return emptyValue;                 // NOTHING SAVED YET
  }
  return JSON.parse(text);             // TEXT -> ARRAY / OBJECT
}

function saveToCave(key, value) {
  localStorage.setItem(key, JSON.stringify(value));   // ARRAY / OBJECT -> TEXT
}


/* =====================================================
   THE PROVIDER. WRAP WHOLE APP IN THIS.
   ===================================================== */

function AppProvider(props) {

  // useState: REACT REMEMBER THESE. CHANGE THEM -> PAGE DRAW AGAIN.
  const [cart, setCart] = useState(loadFromCave("cart", []));
  const [order, setOrder] = useState(loadFromCave("order", null));
  const [user, setUser] = useState(loadFromCave("user", null));
  const [darkMode, setDarkMode] = useState(loadFromCave("darkMode", false));
  const [toast, setToast] = useState("");


  // useEffect: EVERY TIME cart CHANGE -> SAVE IT. (same for others)
  useEffect(function () { saveToCave("cart", cart); }, [cart]);
  useEffect(function () { saveToCave("order", order); }, [order]);
  useEffect(function () { saveToCave("user", user); }, [user]);

  // useEffect: DARK MODE CHANGE -> ADD / REMOVE CLASS ON <body>
  useEffect(function () {
    saveToCave("darkMode", darkMode);
    if (darkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }, [darkMode]);

  /* ---------- GO TO ANOTHER PAGE ---------- */
  function goTo(fileName) {
    window.location.href = fileName;      // OPEN ANOTHER HTML PAGE
  }


  /* ---------- SMALL POP MESSAGE 🍞 ---------- */
  function showToast(message) {
    setToast(message);
    setTimeout(function () {
      setToast("");                       // 2 SEC LATER, HIDE
    }, 2000);
  }


  /* ---------- ADD FOOD TO CART ----------
     REACT RULE: NEVER CHANGE OLD ARRAY. MAKE NEW ARRAY.
     REACT SEE NEW ARRAY -> DRAW AGAIN.                              */
  function addToCart(food, restaurantName) {
    let found = false;

    // SAME FOOD FROM SAME RESTAURANT? MAKE COPY WITH qty + 1
    let newCart = cart.map(function (item) {
      if (item.name == food.name && item.restaurant == restaurantName) {
        found = true;
        return { ...item, qty: item.qty + 1 };
      }
      return item;
    });

    // NEW FOOD? ADD NEW OBJECT AT END
    if (found == false) {
      newCart.push({
        name: food.name,
        price: food.price,
        veg: food.veg,
        image: food.image,
        qty: 1,
        restaurant: restaurantName
      });
    }

    setCart(newCart);
    showToast("✅ " + food.name + " added to cart!");
  }


  /* ---------- + AND − BUTTONS ---------- */
  function changeQty(index, change) {
    let newCart = cart.map(function (item, i) {
      if (i == index) {
        return { ...item, qty: item.qty + change };
      }
      return item;
    });

    // FILTER: THROW AWAY FOOD WITH qty 0
    newCart = newCart.filter(function (item) {
      return item.qty > 0;
    });

    setCart(newCart);
  }


  /* ---------- REMOVE ONE FOOD ---------- */
  function removeFood(index) {
    let newCart = cart.filter(function (item, i) {
      return i != index;                  // KEEP ALL EXCEPT THIS ONE
    });
    setCart(newCart);
  }


  /* ---------- PLACE ORDER ---------- */
  function placeOrder(total) {
    let newOrder = {
      items: cart,
      total: total,
      time: new Date().toLocaleTimeString()
    };

    // SAVE RIGHT NOW (PAGE IS ABOUT TO CHANGE, NO TIME TO WAIT)
    saveToCave("order", newOrder);
    saveToCave("cart", []);
    setOrder(newOrder);
    setCart([]);
    goTo("track.html");
  }


  /* ---------- LOGIN / LOGOUT / DARK MODE ---------- */
  function login(name) {
    saveToCave("user", name);             // SAVE NOW, PAGE WILL CHANGE SOON
    setUser(name);
  }

  function logout() {
    setUser(null);
    showToast("👋 Logged out");
  }

  function toggleDarkMode() {
    setDarkMode(!darkMode);               // true -> false, false -> true
  }


  // EVERYTHING IN THIS BOX IS SHARED WITH ALL COMPONENTS
  let sharedStuff = {
    cart, addToCart, changeQty, removeFood,
    order, placeOrder,
    user, login, logout,
    darkMode, toggleDarkMode,
    toast, showToast,
    goTo
  };

  return (
    <AppContext.Provider value={sharedStuff}>
      {props.children}
    </AppContext.Provider>
  );
}
