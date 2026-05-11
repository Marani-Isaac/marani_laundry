import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import '../styles/MakePaymentComponent.css';

const MakePaymentComponent = ({ orderDetails, cartItems = [] }) => {
    const navigate = useNavigate();
    const [phone, setPhone] = useState("");
    const [loading, setLoading] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [paymentComplete, setPaymentComplete] = useState(false);

    // Use orderDetails if available, otherwise use legacy product structure
    const paymentAmount = orderDetails?.total || 0;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");
        setLoading("Processing payment...");

        try {
            const data = new FormData();
            data.append("amount", paymentAmount);
            data.append("phone", phone);

            // Call M-Pesa API
            const response = await axios.post("https://wmarani.alwaysdata.net/api/mpesa_payment", data);
            console.log(response);

            if (response.status === 200) {
                setLoading("");
                setSuccess(response.data.message);
                setPaymentComplete(true);
                setPhone("");

                // Show success message and redirect after 3 seconds
                setTimeout(() => {
                    navigate('/');
                }, 3000);
            }
        } catch (error) {
            setLoading("");
            setError(error.message || "Payment failed. Please try again.");
        }
    };

    if (paymentComplete) {
        return (
            <div className="payment-container">
                <div className="payment-success">
                    <div className="success-icon">✓</div>
                    <h1>Payment Successful!</h1>
                    <p className="success-message">{success}</p>
                    {orderDetails && (
                        <div className="payment-summary">
                            <h3>Order Details</h3>
                            <p><strong>Order ID:</strong> {orderDetails.orderId}</p>
                            <p><strong>Amount Paid:</strong> KES {orderDetails.total.toFixed(2)}</p>
                            <p><strong>Delivery Address:</strong> {orderDetails.customer.address}, {orderDetails.customer.city}</p>
                        </div>
                    )}
                    <p className="redirect-message">Redirecting to home page...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="payment-container">
            <div className="payment-card">
                <h1>Payment - M-Pesa</h1>

                {orderDetails && (
                    <div className="order-summary-payment">
                        <h3>Order Summary</h3>
                        <div className="order-items">
                            {cartItems.map((item) => (
                                <div key={item.id} className="order-item">
                                    <span>{item.name} ({item.type}) x {item.quantity}</span>
                                    <span>KES {(item.price * item.quantity).toFixed(2)}</span>
                                </div>
                            ))}
                        </div>
                        <div className="order-totals">
                            <div className="total-line">
                                <span>Subtotal:</span>
                                <span>KES {orderDetails.subtotal.toFixed(2)}</span>
                            </div>
                            <div className="total-line">
                                <span>Tax (10%):</span>
                                <span>KES {orderDetails.tax.toFixed(2)}</span>
                            </div>
                            <div className="total-line grand-total">
                                <span>Total Amount Due:</span>
                                <span>KES {orderDetails.total.toFixed(2)}</span>
                            </div>
                        </div>
                        <div className="customer-details-payment">
                            <h4>Delivery To:</h4>
                            <p>{orderDetails.customer.firstName} {orderDetails.customer.lastName}</p>
                            <p>{orderDetails.customer.address}</p>
                            <p>{orderDetails.customer.city} {orderDetails.customer.postalCode}</p>
                            <p>Phone: {orderDetails.customer.phone}</p>
                        </div>
                    </div>
                )}

                {error && <div className="alert alert-danger">{error}</div>}
                {success && <div className="alert alert-success">{success}</div>}
                {loading && <div className="alert alert-info">{loading}</div>}

                <form onSubmit={handleSubmit} className="payment-form">
                    <div className="form-group">
                        <label htmlFor="amount">Amount to Pay</label>
                        <input
                            type="text"
                            id="amount"
                            className="form-control"
                            readOnly
                            value={`KES ${paymentAmount.toFixed(2)}`}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="phone">M-Pesa Phone Number</label>
                        <input
                            type="tel"
                            id="phone"
                            className="form-control"
                            placeholder="Enter M-Pesa number (2547xxxxxxxx)"
                            onChange={(e) => {
                                setPhone(e.target.value);
                            }}
                            value={phone}
                            required
                        />
                        <small className="form-text text-muted">
                            You'll receive a prompt on your phone to enter your M-Pesa PIN
                        </small>
                    </div>

                    <button type="submit" className="btn btn-primary btn-lg w-100">
                        Pay Now - KES {paymentAmount.toFixed(2)}
                    </button>
                </form>

                <div className="payment-info">
                    <h5>Payment Information</h5>
                    <ul>
                        <li>You will receive an M-Pesa prompt on your phone</li>
                        <li>Enter your M-Pesa PIN to confirm payment</li>
                        <li>You'll receive a confirmation SMS</li>
                        <li>Your order will be processed immediately upon payment</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default MakePaymentComponent;