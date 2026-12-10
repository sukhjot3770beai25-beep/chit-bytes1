/* =====================================================
   Login.jsx  —  LOGIN PAGE 🔐
   -----------------------------------------------------
   useState:   what is typed in boxes, message, show password
   useRef:     grab the box with the mistake -> put cursor there
   useContext: login(), goTo()
   ===================================================== */

function Login() {
  const { login, goTo } = useContext(AppContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState({ text: "", type: "" });
  const [showPassword, setShowPassword] = useState(false);

  const emailRef = useRef(null);
  const passwordRef = useRef(null);


  function whenSubmit(event) {
    event.preventDefault();          // STOP! DON'T RELOAD PAGE. ME CHECK FIRST.

    let cleanEmail = email.trim();

    // RULE 1: NO EMPTY BOX
    if (cleanEmail == "" || password == "") {
      setMessage({ text: "⚠️ Fill both boxes first!", type: "error" });
      emailRef.current.focus();
      return;
    }

    // RULE 2: EMAIL NEED "@" AND "."   OR   PHONE NEED 10 NUMBERS
    let isEmail = cleanEmail.includes("@") && cleanEmail.includes(".");
    let isPhone = !isNaN(cleanEmail) && cleanEmail.length == 10;

    if (!isEmail && !isPhone) {
      setMessage({ text: "⚠️ Enter a valid email or 10-digit phone number.", type: "error" });
      emailRef.current.focus();
      return;
    }

    // RULE 3: PASSWORD MUST BE 6+ LETTERS
    if (password.length < 6) {
      setMessage({ text: "⚠️ Password too short. Need at least 6 characters.", type: "error" });
      passwordRef.current.focus();
      return;
    }

    // ALL RULES PASS 🎉  pranav@gmail.com -> Pranav
    let name = "Foodie";
    if (isEmail) {
      name = cleanEmail.split("@")[0];
      name = name.charAt(0).toUpperCase() + name.slice(1);
    }

    login(name);
    setMessage({ text: "✅ Welcome, " + name + "! Taking you home...", type: "success" });

    setTimeout(function () {
      goTo("home.html");
    }, 1500);
  }


  return (
    <div className="login-wrap">
      <div className="login-image">
        <div className="login-image-inner">
          <img src="https://placehold.co/340x220/ffffff/e23744?text=Chit-Bytes" alt="Chit-Bytes" />
          <h2>Good food, delivered fast.</h2>
          <p>Log in to order from your favourite restaurants and track deliveries in real time.</p>
        </div>
      </div>

      <div className="login-form-box">
        <form onSubmit={whenSubmit} noValidate>
          <h1>Log in</h1>
          <p className="sub">Welcome back to Chit-Bytes</p>

          {message.text != "" && <div className={"msg-box " + message.type}>{message.text}</div>}

          <div className="form-group">
            <label htmlFor="email">Email or phone number</label>
            <input
              id="email" type="text" placeholder="you@example.com"
              ref={emailRef}
              value={email}
              onChange={function (e) { setEmail(e.target.value); }}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div className="password-wrap">
              <input
                id="password" placeholder="••••••••"
                type={showPassword ? "text" : "password"}
                ref={passwordRef}
                value={password}
                onChange={function (e) { setPassword(e.target.value); }}
              />
              <button type="button" className="eye-btn" onClick={function () { setShowPassword(!showPassword); }}>
                {showPassword ? "🙈" : "👁️"}
              </button>
            </div>
          </div>

          <button type="submit" className="login-submit">Log in</button>

          <p className="form-toggle">
            New to Chit-Bytes? <a onClick={function () { goTo("signup.html"); }}>Create an account</a>
          </p>
        </form>
      </div>
    </div>
  );
}
