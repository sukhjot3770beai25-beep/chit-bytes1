/* =====================================================
   Footer.jsx  —  BOTTOM OF PAGE
   FOOTER LINKS LIVE IN AN ARRAY. .map() DRAW THEM.
   ===================================================== */

const FOOTER_COLUMNS = [
  { title: "Chit-Bytes", links: ["About us", "Careers", "Blog"] },
  { title: "For restaurants", links: ["Partner with us", "Apps for you"] },
  { title: "Learn more", links: ["Privacy", "Terms", "Security"] },
  { title: "Social", links: ["Instagram", "Twitter", "Facebook"] }
];

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-cols">
        {FOOTER_COLUMNS.map(function (column) {
          return (
            <div key={column.title}>
              <h4>{column.title}</h4>
              <ul>
                {column.links.map(function (link) {
                  return <li key={link}>{link}</li>;
                })}
              </ul>
            </div>
          );
        })}
      </div>
      <div className="footer-bottom">
        © 2026 Chit-Bytes. This is a student project, not a real food delivery service.
      </div>
    </footer>
  );
}
