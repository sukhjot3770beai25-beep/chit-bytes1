/* =====================================================
   App.jsx  —  THE FRAME AROUND EVERY PAGE 🖼️
   -----------------------------------------------------
   EVERY HTML PAGE (home.html, cart.html, ...) CALL:
       startPage(<Home />)
   AND GET THE SAME FRAME:
       Header  +  the page  +  Footer  +  Toast

   useContext: App read "toast" from the shared cave
   ===================================================== */

function App(props) {
  const { toast } = useContext(AppContext);

  return (
    <div>
      <Header />
      <main>{props.children}</main>
      {props.showFooter && <Footer />}

      {/* TOAST ALWAYS THERE. "show" CLASS MAKE IT SLIDE IN. */}
      <div className={toast != "" ? "toast show" : "toast"}>{toast}</div>
    </div>
  );
}


/* ---------- START REACT ON THIS PAGE 🔥 ----------
   FIND <div id="root"> IN THE HTML. PUT THE PAGE INSIDE.
   AppProvider WRAP EVERYTHING SO EVERY COMPONENT CAN useContext.    */

function startPage(pageContent, showFooter = true) {
  const root = ReactDOM.createRoot(document.getElementById("root"));
  root.render(
    <AppProvider>
      <App showFooter={showFooter}>{pageContent}</App>
    </AppProvider>
  );
}
