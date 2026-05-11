import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/FooterComponent.css';

const FooterComponent = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-content">
                    {/* Brand Section */}
                    <div className="footer-section">
                        <h3 className="footer-title">5Sisters CleanWash Laundry</h3>
                        <p className="footer-description">Professional laundry with pickup & delivery.</p>
                    </div>

                    {/* Quick Links Section */}
                    <div className="footer-section">
                        <h4 className="footer-heading">Quick Links</h4>
                        <div className="footer-links">
                            <Link to="/">Home</Link>
                            <span className="separator">|</span>
                            <a href="#services">Services</a>
                            <span className="separator">|</span>
                            <a href="#pricing">Pricing</a>
                            <span className="separator">|</span>
                            <a href="#contact">Contact</a>
                        </div>
                    </div>

                    {/* Services Section */}
                    <div className="footer-section">
                        <h4 className="footer-heading">Services</h4>
                        <ul className="footer-list">
                            <li>Washing</li>
                            <li>Ironing</li>
                            <li>Dry Cleaning</li>
                        </ul>
                    </div>

                    {/* Contact Section */}
                    <div className="footer-section">
                        <h4 className="footer-heading">Contact</h4>
                        <p className="footer-contact">
                            <strong>Phone:</strong> +254118605602
                        </p>
                        <p className="footer-contact">
                            <strong>Email:</strong> maraniisaac1541@gmail.com
                        </p>
                    </div>

                    {/* Social Media Section */}
                    <div className="footer-section">
                        <h4 className="footer-heading">Follow Us</h4>
                        <div className="footer-social">
                            <a href="#instagram" className="social-link">Instagram</a>
                            <span className="separator">|</span>
                            <a href="#facebook" className="social-link">Facebook</a>
                            <span className="separator">|</span>
                            <a href="#tiktok" className="social-link">TikTok</a>
                        </div>
                    </div>
                </div>

                {/* Copyright Section */}
                <div className="footer-bottom">
                    <p className="copyright">© 2026 Its Marani's upthoughts</p>
                </div>
            </div>
        </footer>
    );
};

export default FooterComponent;
