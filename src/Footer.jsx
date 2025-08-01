

function Footer() {
  return (
    <div>
      <style>{`
        .footer {
          background-color: #222;
          color: #eee;
          padding: 40px 20px 20px;
          font-family: Arial, sans-serif;
        }

        .footer-container {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          max-width: 1100px;
          margin: auto;
        }

        .footer h3 {
          margin-bottom: 10px;
          color: #fff;
        }

        .footer-about,
        .footer-links,
        .footer-contact {
          flex: 1 1 250px;
          margin: 10px;
        }

        .footer-links ul {
          list-style: none;
          padding: 0;
        }

        .footer-links a {
          color: #ccc;
          text-decoration: none;
        }

        .footer-links a:hover {
          color: #fff;
        }

        .footer-bottom {
          text-align: center;
          margin-top: 30px;
          border-top: 1px solid #444;
          padding-top: 15px;
          font-size: 14px;
        }
      `}</style>

      <footer className="footer">
        <div className="footer-container">
          <div className="footer-about">
            <h3>About Us</h3>
            <p>We provide quality services to help you grow your business.</p>
          </div>
          <div className="footer-links">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/about">About</a></li>
              <li><a href="/services">Services</a></li>
              <li><a href="/contact">Contact</a></li>
            </ul>
          </div>
          <div className="footer-contact">
            <h3>Contact</h3>
            <p>Email: info@example.com</p>
            <p>Phone: +91 12345 67890</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 Your Company. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default Footer;