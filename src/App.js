import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { useState } from 'react';
import GetServiceComponent from './components/GetServiceComponent';
import SignInComponent from './components/SignInComponent';
import SignUpComponent from './components/SignUpComponent';
import AddItemComponents from './components/AddItemComponent';
import MakePaymentComponent from './components/MakePaymentComponent';
import CartComponent from './components/CartComponent';
import CheckoutComponent from './components/CheckoutComponent';
import FooterComponent from './components/FooterComponent';
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.min.js";
import NerveBarComponent from './components/NerveBarComponent';
import AboutUsComponent from './components/AboutUsComponent';

const ProtectedRoute = ({ user, requiredRole, children }) => {
  if (!user) {
    return <div className="text-center mt-5">
      <h3>Please sign in to access this page</h3>
      <a href="/signin" className="btn btn-primary">Sign In</a>
    </div>;
  }

  if (requiredRole && user.role !== requiredRole) {
    return <div className="text-center mt-5">
      <h3>Access denied. Admin privileges required.</h3>
      <a href="/" className="btn btn-primary">Go Home</a>
    </div>;
  }

  return children;
};

function App() {
  const [cart, setCart] = useState([]);
  const [orderDetails, setOrderDetails] = useState(null);
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')) || null);

  const addToCart = (item) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((cartItem) => cartItem.id === item.id);

      if (existingItem) {
        return prevCart.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + (item.quantity || 1) }
            : cartItem
        );
      }

      return [...prevCart, { ...item, quantity: item.quantity || 1 }];
    });
  };

  const removeFromCart = (itemId) => {
    setCart(cart.filter(cartItem => cartItem.id !== itemId));
  };

  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(itemId);
    } else {
      setCart(cart.map(cartItem =>
        cartItem.id === itemId
          ? { ...cartItem, quantity: newQuantity }
          : cartItem
      ));
    }
  };

  const clearCart = () => {
    setCart([]);
  };

  const calculateTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
    setCart([]); // Clear cart on logout
  };

  return (
    <BrowserRouter>
      <div className="container-fluid">
        <div className="App">
          <NerveBarComponent cartCount={cart.length} user={user} onLogout={handleLogout} />
          <header className="App-header">
            <h1>5sister Laundry Services</h1>
            <p>
              Fast & affordable laundry pickup in Nairobi
            </p>

          </header>

          <Routes>
            <Route path='/' element={<GetServiceComponent addToCart={addToCart} />} />
            <Route path='/signin' element={<SignInComponent onLogin={setUser} />} />
            <Route path='/signup' element={<SignUpComponent onLogin={setUser} />} />
            <Route path='/additem' element={
              <ProtectedRoute user={user} requiredRole="admin">
                <AddItemComponents addToCart={addToCart} />
              </ProtectedRoute>
            } />
            <Route path='/makepayment' element={<MakePaymentComponent />} />
            <Route path='/aboutus' element={<AboutUsComponent />} />
            <Route
              path='/cart'
              element={
                <CartComponent
                  cartItems={cart}
                  onRemoveItem={removeFromCart}
                  onUpdateQuantity={updateQuantity}
                  onCheckout={clearCart}
                />
              }
            />
            <Route
              path='/checkout'
              element={
                <CheckoutComponent
                  cartItems={cart}
                  total={calculateTotal()}
                  onOrderSubmit={(order) => {
                    setOrderDetails(order);
                  }}
                />
              }
            />
            <Route path='/makepayment' element={<MakePaymentComponent orderDetails={orderDetails} cartItems={cart} />} />
          </Routes>
        </div>
      </div>
      <FooterComponent />

    </BrowserRouter>
  );
}

export default App;
