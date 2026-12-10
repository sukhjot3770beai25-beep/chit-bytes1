/* =====================================================
   Signup.jsx  —  CREATE ACCOUNT PAGE 📝
   -----------------------------------------------------
   useState:   one object holds all 4 boxes
   useRef:     put cursor in first box when page open
   useEffect:  do that focus once
   useContext: login(), goTo()
   ===================================================== */

function Signup() {
  const { login, goTo } = useContext(AppContext);

  // ONE OBJECT FOR ALL BOXES
  const [form, setForm] = useState({ name: "", email: "", password: "", password2: "" });
  const [message, setMessage] = useState({ text: "", type: "" });
  const [showPassword, setShowPassword] = useState(false);

  const nameRef = useRef(null);

  // PAGE OPEN -> CURSOR IN NAME BOX
  useEffect(function () {
    nameRef.current.focus();
  }, []);


  // ANY BOX CHANGE -> COPY OBJECT, CHANGE ONE KEY
  function whenTyping(event) {
    setForm({ ...form, [event.target.id]: event.target.value });
  }


  function whenSubmit(event) {
    event.preventDefault();

    let name = form.name.trim();
    let email = form.email.trim();

    // RULE 1: NO EMPTY BOX
    if (name == "" || email == "" || form.password == "" || form.password2 == "") {
      setMessage({ text: "⚠️ Fill all boxes first!", type: "error" });
      return;
    }

    // RULE 2: EMAIL NEED "@" AND "."
    if (!email.includes("@") || !email.includes(".")) {
      setMessage({ text: "⚠️ Enter a valid email.", type: "error" });
      return;
    }

    // RULE 3: PASSWORD MUST BE 6+ LETTERS
    if (form.password.length < 6) {
      setMessage({ text: "⚠️ Password too short. Need at least 6 characters.", type: "error" });
      return;
    }

    // RULE 4: BOTH PASSWORDS MUST BE SAME
    if (form.password != form.password2) {
      setMessage({ text: "⚠️ Passwords do not match.", type: "error" });
      return;
    }

    // ALL RULES PASS 🎉  "Pranav Marjara" -> "Pranav"
    let firstName = name.split(" ")[0];
    login(firstName);
    setMessage({ text: "✅ Account created! Welcome, " + firstName + " 🎉", type: "success" });

    setTimeout(function () {
      goTo("home.html");
    }, 1500);
  }


  return (
    <div className="login-wrap">
      <div className="login-image">
        <div className="login-image-inner">
          <img src="https://placehold.co/340x220/ffffff/e23744?text=Chit-Bytes" alt="Chit-Bytes" />
          <h2>Join Chit-Bytes today.</h2>
          <p>Create an account to order food from the best restaurants in Patiala.</p>
        </div>
      </div>

      <div className="login-form-box">
        <form onSubmit={whenSubmit} noValidate>
          <h1>Create account</h1>
          <p className="sub">It takes less than a minute</p>

          {message.text != "" && <div className={"msg-box " + message.type}>{message.text}</div>}

          <div className="form-group">
            <label htmlFor="name">Full name</label>
            <input id="name" type="text" placeholder="Your name" ref={nameRef} value={form.name} onChange={whenTyping} />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input id="email" type="text" placeholder="you@example.com" value={form.email} onChange={whenTyping} />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div className="password-wrap">
              <input
                id="password" placeholder="At least 6 characters"
                type={showPassword ? "text" : "password"}
                value={form.password} onChange={whenTyping}
              />
              <button type="button" className="eye-btn" onClick={function () { setShowPassword(!showPassword); }}>
                {showPassword ? "🙈" : "👁️"}
              </button>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="password2">Retype password</label>
            <input id="password2" type="password" placeholder="Same password again" value={form.password2} onChange={whenTyping} />
          </div>

          <button type="submit" className="login-submit">Create account</button>

          <p className="form-toggle">
            Already have an account? <a onClick={function () { goTo("login.html"); }}>Log in</a>
          </p>
        </form>
      </div>
    </div>
  );
}
