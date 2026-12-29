export default function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="footer-section">
          <h3>KultStyle</h3>
          <p>Modern fashion for everyday style.</p>
        </div>
        <div className="footer-section">
          <h4>Company</h4>
          <p>About</p>
          <p>Contact</p>
          <p>Careers</p>
        </div>
        <div className="footer-section">
          <h4>Support</h4>
          <p>Shipping</p>
          <p>Returns</p>
          <p>Payment</p>
        </div>
        <div className="footer-section">
          <h4>Newsletter</h4>
          <input type="email" placeholder="Enter your email" />{' '}
          <button>Subscribe</button>
        </div>
      </footer>
      <div className="copyright">© 2026 KultStyle. All rights reserved.</div>
    </>
  );
}
