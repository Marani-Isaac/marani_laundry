import React from 'react';

const AboutUsComponent = () => {
    return (
        <div className="about-us-container">
            <div className="about-us-header">
                <h1>About 5Sisters Laundry</h1>
            </div>

            <div className="about-us-content">
                <section className="mission-section">
                    <h2>Our Mission</h2>
                    <p>
                        At 5Sisters Laundry, we are committed to providing top-quality laundry services
                        with exceptional customer care. Our mission is to make laundry management easy,
                        convenient, and reliable for our valued customers.
                    </p>
                </section>

                <section className="values-section">
                    <h2>Our Values</h2>
                    <ul>
                        <li><strong>Quality:</strong> We ensure every item is treated with utmost care</li>
                        <li><strong>Reliability:</strong> Timely delivery and consistent service</li>
                        <li><strong>Customer Focus:</strong> Your satisfaction is our priority</li>
                        <li><strong>Integrity:</strong> Honest and transparent business practices</li>
                    </ul>
                </section>

                <section className="services-section">
                    <h2>Our Services</h2>
                    <p>
                        We offer a comprehensive range of laundry services including:
                    </p>
                    <ul>
                        <li>Dry Cleaning</li>
                        <li>Washing and Folding</li>
                        <li>Ironing Services</li>
                        <li>Stain Removal</li>
                        <li>Express Services</li>
                        <li>Home Pickup and Delivery</li>
                    </ul>
                </section>

                <section className="contact-section">
                    <h2>Get In Touch</h2>
                    <p>
                        Have questions? We'd love to hear from you. Contact us for more information
                        about our services and how we can help you.
                    </p>
                    <button className="contact-button">Contact Us</button>
                </section>
            </div>
        </div>
    );
};

export default AboutUsComponent;
