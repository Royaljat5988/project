import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ProfileContext } from './App';

function Header() {
  const { profileData } = useContext(ProfileContext); 

  return (
    <div>
      <style>{`
        .header {
          background-color: #222;
          color: #eee;
          padding: 20px;
          font-family: Arial, sans-serif;
        }

        .header-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          max-width: 1100px;
          margin: auto;
          flex-wrap: wrap;
        }

        .logo {
          font-size: 24px;
          font-weight: bold;
          color: #ffff;
          text-decoration: none;
        }

        .search {
          padding: 8px;
          border-radius: 4px;
          border: none;
          font-size: 14px;
          color: #ffff;
        }

        .nav-links {
          display: flex;
          gap: 20px;
          margin-top: 10px;
        }

        .nav-links a {
          color: #ccc;
          text-decoration: none;
          font-size: 16px;
        }

        .nav-links a:hover {
          color: #fff;
        }
      `}</style>

      <header className="header">
        <div className="header-container">
          <Link to="/" className="logo">Grafiqe Back Cover</Link>
          <input type="text" className="search" placeholder="Search Here" />
          <nav className="nav-links">
            <Link to="/product">Product</Link>
            <Link to="/about">About</Link>
            <Link to="/services">Services</Link>
            <Link to="/contact">Contact</Link>

            {
              profileData?.email ? (
                <Link to= "/profile" style={{ color: 'white', fontWeight: 'bold' }}>{profileData.email}</Link>
              ) : (
                <Link to="/sign">Sign-In</Link>
              )
            }

          </nav>
        </div>
      </header>
    </div>
  );
}

export default Header;