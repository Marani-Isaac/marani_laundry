import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/CheckoutComponent.css';

const CheckoutComponent = ({ cartItems = [], total = 0, onOrderSubmit }) => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        postalCode: '',
        paymentMethod: 'credit-card',
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });
    };

    const calculateSubtotal = () => {
        return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
    };

    const calculateTax = () => {
        return calculateSubtotal() * 0.1;
    };

    const calculateTotal = () => {
        return calculateSubtotal() + calculateTax();
    };

    const handlePlaceOrder = (e) => {
        e.preventDefault();

        // Validate form
        if (!formData.firstName || !formData.lastName || !formData.email || !formData.phone || !formData.address) {
            alert('Please fill in all required fields');
            return;
        }

        // Generate order ID
        const newOrderId = `ORD-${Date.now()}`;

        // Create order details object
        const orderData = {
            orderId: newOrderId,
            customer: formData,
            items: cartItems,
            subtotal: calculateSubtotal(),
            tax: calculateTax(),
            total: calculateTotal(),
            paymentMethod: formData.paymentMethod,
            timestamp: new Date().toLocaleString(),
        };

        // Log order details
        console.log('Order Placed:', orderData);

        // Pass order details to parent and navigate to payment
        if (onOrderSubmit) {
            onOrderSubmit(orderData);
        }

        // Navigate to payment page
        navigate('/makepayment');
    };

    return (
        <div className="checkout-container">
            <div className="checkout-header">
                <h1>Checkout</h1>
            </div>

            <div className="checkout-content">
                <div className="checkout-form-section">
                    <form onSubmit={handlePlaceOrder} className="checkout-form">
                        <div className="form-section">
                            <h3>Delivery Information</h3>

                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="firstName">First Name *</label>
                                    <input
                                        type="text"
                                        id="firstName"
                                        name="firstName"
                                        value={formData.firstName}
                                        onChange={handleInputChange}
                                        required
                                        className="form-control"
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="lastName">Last Name *</label>
                                    <input
                                        type="text"
                                        id="lastName"
                                        name="lastName"
                                        value={formData.lastName}
                                        onChange={handleInputChange}
                                        required
                                        className="form-control"
                                    />
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="email">Email *</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        required
                                        className="form-control"
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="phone">Phone Number *</label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                        required
                                        className="form-control"
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="address">Street Address *</label>
                                <input
                                    type="text"
                                    id="address"
                                    name="address"
                                    value={formData.address}
                                    onChange={handleInputChange}
                                    required
                                    className="form-control"
                                />
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="city">City</label>
                                    <input
                                        type="text"
                                        id="city"
                                        name="city"
                                        value={formData.city}
                                        onChange={handleInputChange}
                                        className="form-control"
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="postalCode">Postal Code</label>
                                    <input
                                        type="text"
                                        id="postalCode"
                                        name="postalCode"
                                        value={formData.postalCode}
                                        onChange={handleInputChange}
                                        className="form-control"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="form-section">
                            <h3>Payment Method</h3>
                            <div className="payment-options">
                                <label className="radio-option">
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value="credit-card"
                                        checked={formData.paymentMethod === 'credit-card'}
                                        onChange={handleInputChange}
                                    />
                                    Credit Card / Debit Card
                                </label>
                                <label className="radio-option">
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value="mobile-payment"
                                        checked={formData.paymentMethod === 'mobile-payment'}
                                        onChange={handleInputChange}
                                    />
                                    Mobile Payment (M-Pesa)
                                </label>
                                <label className="radio-option">
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value="bank-transfer"
                                        checked={formData.paymentMethod === 'bank-transfer'}
                                        onChange={handleInputChange}
                                    />
                                    Bank Transfer
                                </label>
                            </div>
                        </div>

                        <button type="submit" className="btn btn-success btn-lg w-100 mt-4">
                            Place Order
                        </button>
                    </form>
                </div>

                <div className="order-summary-section">
                    <div className="summary-card sticky">
                        <h3>Order Summary</h3>

                        <div className="items-breakdown">
                            {cartItems.map((item) => (
                                <div key={item.id} className="breakdown-item">
                                    <div className="item-details">
                                        <span className="item-name">{item.name}</span>
                                        <span className="item-type">({item.type})</span>
                                    </div>
                                    <div className="item-calculation">
                                        <span className="calculation-detail">
                                            KES {item.price} × {item.quantity}
                                        </span>
                                        <span className="item-total">
                                            KES {(item.price * item.quantity).toFixed(2)}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="divider"></div>

                        <div className="summary-calculations">
                            <div className="calculation-row">
                                <span>Subtotal:</span>
                                <span>KES {calculateSubtotal().toFixed(2)}</span>
                            </div>
                            <div className="calculation-row">
                                <span>Tax (10%):</span>
                                <span>KES {calculateTax().toFixed(2)}</span>
                            </div>
                            <div className="calculation-row grand-total">
                                <span>Total:</span>
                                <span>KES {calculateTotal().toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CheckoutComponent;
