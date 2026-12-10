/* =====================================================
   Loading.jsx  —  INTRO SCREEN ⏳
   -----------------------------------------------------
   useState:  typed = letters shown so far
   useEffect: start typewriter when screen appear,
              after 5 sec go to home.html
   ===================================================== */

const WELCOME_WORDS = "Welcome to Chit-Bytes";

function Loading() {
  const [typed, setTyped] = useState("");

  useEffect(function () {
    let i = 0;

    // EVERY 120 ms ADD ONE MORE LETTER  ⌨️
    let typer = setInterval(function () {
      i = i + 1;
      setTyped(WELCOME_WORDS.slice(0, i));
      if (i >= WELCOME_WORDS.length) {
        clearInterval(typer);
      }
    }, 120);

    // AFTER 5 SEC, INTRO FINISHED
    let finish = setTimeout(function () {
      window.location.href = "home.html";
    }, 5000);

    // CLEAN UP TIMERS IF SCREEN GO AWAY EARLY
    return function () {
      clearInterval(typer);
      clearTimeout(finish);
    };
  }, []);

  return (
    <div className="intro">
      <div className="intro-logo">Chit<span>-Bytes</span></div>
      <div className="intro-center">
        <h2 className="intro-type">{typed}</h2>
        <p>Loading delicious experiences...</p>
        <div className="intro-bar"><div className="intro-fill"></div></div>
        <a className="intro-skip" href="home.html">Skip →</a>
      </div>
      <div className="intro-footer">Powered by Chit-Bytes</div>
    </div>
  );
}
