import { Link } from "react-router-dom";

const NervebarComponent = ({ cartCount = 0, user, onLogout }) => {
    return (
        <nav className="navbar navbar-expand-lg">
            <Link className="navbar-brand" to="/"><img src="laundrylogo.png" alt="" height="250px" width="250px" /></Link>
            <button className="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#navbarCollapse">
                <span className="navbar-toggler-icon"></span>
            </button>

            <div className="collapse navbar-collapse" id="navbarCollapse">
                <div className="navbar-nav">

                    <button className="button">
                        <Link className="nav-link" to="/"><b>Home</b></Link>
                    </button>

                    {user && user.role === 'admin' && (
                        <button className="button">
                            <Link className="nav-link" to="/additem"><b>Add Items</b></Link>
                        </button>
                    )}

                    <button className="button">
                        <Link className="nav-link" to="/aboutus"><b>About Us</b></Link>
                    </button>

                    <button className="button">
                        <Link className="nav-link" to="/cart"><b>Cart {cartCount > 0 && `(${cartCount})`}</b></Link>
                    </button>
                </div>

                <div className="navbar-nav ms-auto">
                    {user ? (
                        <div className="d-flex align-items-center">
                            <span className="me-3 text-white">Welcome, {user.username} ({user.role})</span>
                            <button className="button" onClick={onLogout}>
                                <b>Logout</b>
                            </button>
                        </div>
                    ) : (
                        <>
                            <button className="button">
                                <Link className="nav-link" to="/signin"><b>Sign In</b></Link>
                            </button>
                            <button className="button">
                                <Link className="nav-link" to="/signup"><b>Sign Up</b></Link>
                            </button>
                        </>
                    )}
                </div>
            </div>
        </nav>
    )
}

export default NervebarComponent;