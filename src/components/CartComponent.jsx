import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/CartComponent.css';

const CartComponent = ({ cartItems = [], onRemoveItem, onUpdateQuantity, onCheckout }) => {
    const handleQuantityChange = (itemId, newQuantity) => {
        if (newQuantity < 1) return;
        onUpdateQuantity(itemId, newQuantity);
    };

    const handleRemoveItem = (itemId) => {
        onRemoveItem(itemId);
    };

    const calculateItemTotal = (item) => {
        return item.price * item.quantity;
    };

    const calculateSubtotal = () => {
        return cartItems.reduce((total, item) => total + calculateItemTotal(item), 0);
    };

    const calculateTax = () => {
        return calculateSubtotal() * 0.1; // 10% tax
    };

    const calculateTotal = () => {
        return calculateSubtotal() + calculateTax();
    };

    if (cartItems.length === 0) {
        return (
            <div className="cart-container">
                <div className="empty-cart">
                    <h2>Your Cart is Empty</h2>
                    <p>Add items to your cart to get started.</p>
                    <Link to="/" className="btn btn-primary">
                        Continue Shopping
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="cart-container">
            <div className="cart-header">
                <h1>Shopping Cart</h1>
            </div>

            <div className="cart-content">
                <div className="cart-items-section">
                    <table className="cart-table">
                        <thead>
                            <tr>
                                <th>Item</th>
                                <th>Type</th>
                                <th>Price</th>
                                <th>Quantity</th>
                                <th>Total</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {cartItems.map((item) => (
                                <tr key={item.id} className="cart-item-row">
                                    <td>{item.name}</td>
                                    <td>{item.type}</td>
                                    <td>KES {item.price.toFixed(2)}</td>
                                    <td>
                                        <div className="quantity-control">
                                            <button
                                                className="qty-btn"
                                                onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                                            >
                                                -
                                            </button>
                                            <input
                                                type="number"
                                                min="1"
                                                value={item.quantity}
                                                onChange={(e) => handleQuantityChange(item.id, parseInt(e.target.value))}
                                                className="qty-input"
                                            />
                                            <button
                                                className="qty-btn"
                                                onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                                            >
                                                +
                                            </button>
                                        </div>
                                    </td>
                                    <td className="item-total">KES {calculateItemTotal(item).toFixed(2)}</td>
                                    <td>
                                        <button
                                            className="btn btn-danger btn-sm"
                                            onClick={() => handleRemoveItem(item.id)}
                                        >
                                            Remove
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="cart-summary-section">
                    <div className="summary-card">
                        <h3>Order Summary</h3>
                        <div className="summary-row">
                            <span>Subtotal:</span>
                            <span>KES {calculateSubtotal().toFixed(2)}</span>
                        </div>
                        <div className="summary-row">
                            <span>Tax (10%):</span>
                            <span>KES {calculateTax().toFixed(2)}</span>
                        </div>
                        <div className="summary-row total">
                            <span>Total:</span>
                            <span>KES {calculateTotal().toFixed(2)}</span>
                        </div>
                        <Link to="/checkout" className="btn btn-success btn-lg w-100 mt-3">
                            Proceed to Checkout
                        </Link>
                        <Link to="/" className="btn btn-secondary btn-lg w-100 mt-2">
                            Continue Shopping
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CartComponent;
