/* =====================================================
   Home.jsx  —  HOME PAGE 🔥
   -----------------------------------------------------
   useState:   time, search word, restaurants, loading
   useEffect:  1) live clock (setInterval)
               2) load restaurants with a PROMISE
               3) put cursor in search box
   useRef:     grab the search <input> to focus it
   useContext: user name for greeting
   IMAGES THROUGH ARRAY: CATEGORIES.map() and restaurants.map()
   ===================================================== */


/* ---------- PROMISE: PRETEND TO GET RESTAURANTS FROM SERVER ----------
   REAL APP ASK SERVER. SERVER TAKE TIME.
   ME PRETEND: WAIT 0.8 SEC, THEN resolve(RESTAURANTS).               */

function loadRestaurants() {
  return new Promise(function (resolve, reject) {
    setTimeout(function () {
      if (RESTAURANTS.length > 0) {
        resolve(RESTAURANTS);             // PROMISE KEPT 👍
      } else {
        reject("No restaurants found 😢"); // PROMISE BROKEN 👎
      }
    }, 800);
  });
}


/* ---------- GREETING BY TIME ---------- */

function getGreeting(hour, name) {
  if (hour < 12) {
    return "Good morning, " + name + " ☀️ Breakfast time!";
  } else if (hour < 17) {
    return "Good afternoon, " + name + " 🌤️ Lunch time!";
  } else if (hour < 21) {
    return "Good evening, " + name + " 🌆 Snack time!";
  } else {
    return "Late night, " + name + "? 🌙 Midnight cravings!";
  }
}


function Home() {
  const { user } = useContext(AppContext);

  const [time, setTime] = useState(new Date());
  const [search, setSearch] = useState("");
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const searchRef = useRef(null);         // WILL POINT TO <input>


  // useEffect #1: LIVE CLOCK. TICK EVERY 1 SEC ⏰
  useEffect(function () {
    let timer = setInterval(function () {
      setTime(new Date());
    }, 1000);

    return function () {
      clearInterval(timer);               // LEAVE PAGE -> STOP CLOCK
    };
  }, []);


  // useEffect #2: LOAD RESTAURANTS (PROMISE) 🍽️
  useEffect(function () {
    loadRestaurants()
      .then(function (list) {
        setRestaurants(list);
      })
      .catch(function (message) {
        setError(message);
      })
      .finally(function () {
        setLoading(false);                // LOADING OVER (good or bad)
      });
  }, []);


  // useEffect #3: PUT CURSOR IN SEARCH BOX WHEN PAGE OPEN
  useEffect(function () {
    searchRef.current.focus();
  }, []);


  // SEARCH: KEEP ONLY RESTAURANTS THAT MATCH THE WORD
  let word = search.toLowerCase().trim();
  let shown = restaurants.filter(function (r) {
    let text = (r.name + " " + r.cuisines + " " + r.area).toLowerCase();
    let dishes = r.menu.map(function (d) { return d.name; }).join(" ").toLowerCase();
    return text.includes(word) || dishes.includes(word);
  });

  let name = user ? user : "foodie";


  return (
    <div>
      {/* ===== HERO ===== */}
      <section className="hero">
        <h1>Hungry? We got it. <span>Chit-Bytes it.</span></h1>
        <p>Order food from your favourite restaurants in Patiala, delivered to your door.</p>

        <div className="hero-search">
          <input
            ref={searchRef}
            type="text"
            placeholder="Search for restaurant, cuisine or dish"
            value={search}
            onChange={function (e) { setSearch(e.target.value); }}
          />
          <button onClick={function () { setSearch(""); }}>Clear</button>
        </div>

        <p className="live-clock">
          🕒 <span id="clock">{time.toLocaleTimeString()}</span> · <span>{getGreeting(time.getHours(), name)}</span>
        </p>
      </section>

      {/* ===== CATEGORIES: IMAGES FROM AN ARRAY ===== */}
      <section className="section">
        <h2>What's on your mind?</h2>
        <div className="category-row">
          {CATEGORIES.map(function (cat) {
            return (
              <div className="category-item" key={cat.name} onClick={function () { setSearch(cat.name); }}>
                <img src={cat.image} alt={cat.name} />
                <p>{cat.name}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ===== RESTAURANTS: IMAGES FROM AN ARRAY ===== */}
      <section className="section">
        <h2>Restaurants near you</h2>

        {loading && <p className="loading-text">🍳 Cooking up the list...</p>}
        {error != "" && <p className="no-result" style={{ display: "block" }}>{error}</p>}

        <div className="restaurant-grid">
          {shown.map(function (r) {
            return (
              <a className="restaurant-card" key={r.id} href={"restaurant.html?id=" + r.id}>
                <img src={r.image} alt={r.name} />
                <div className="restaurant-card-body">
                  <div className="restaurant-card-top">
                    <h3>{r.name}</h3>
                    <span className="rating-badge">★ {r.rating}</span>
                  </div>
                  <p>{r.cuisines}</p>
                  <p>{r.time} · {r.cost} for two · {r.area}, Patiala</p>
                </div>
              </a>
            );
          })}
        </div>

        {loading == false && shown.length == 0 && error == "" && (
          <p className="no-result" style={{ display: "block" }}>😢 No restaurant found for "{search}"</p>
        )}
      </section>
    </div>
  );
}
