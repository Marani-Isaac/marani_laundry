import axios from "axios";
import { useState } from "react";
import { FaBox } from "react-icons/fa6";


const AddItemComponent = () => {
    const [product_name, setProductName] = useState("");
    const [product_cost, setProductCost] = useState("");
    const [product_category, setProductCategory] = useState("");
    const [product_description, setProductDescription] = useState("");
    const [product_image, setProductImage] = useState(null);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");

    const categories = [
        { value: "whiteclothes", label: "Heavy Clothing" },
        { value: "beddings", label: "Beddings" },
        { value: "footwears", label: "Shoes" },
        { value: "accessories", label: "Accessories" },
        { value: "otheritems", label: "Other Items" }
    ];

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!product_name || !product_cost || !product_category || !product_description) {
            setError("Please fill all required fields");
            return;
        }

        setLoading(true);
        setError("");
        setSuccess("");

        try {
            const product_data = new FormData();
            product_data.append("item_name", product_name);
            product_data.append("service_cost", product_cost);
            product_data.append("item_category", product_category);
            product_data.append("item_service", product_description);
            if (product_image) {
                product_data.append("item_image", product_image);
            }

            const response = await axios.post(
                "https://wmarani.alwaysdata.net/api/add_service",
                product_data,
                {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                    }
                }
            );

            if (response.status === 200) {
                setSuccess(response.data.message || "Product added successfully!");
                // Reset form
                setProductName("");
                setProductCost("");
                setProductCategory("");
                setProductDescription("");
                setProductImage(null);
            }
        } catch (error) {
            console.error("Error:", error);
            setError(error.response?.data?.message || error.message || "Something went wrong!");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="add-item-container">
            <div className="add-item-card">
                Advanced
                MySQL host: mysql-wmarani.alwaysdata.net

                Version: 11.4 (mariadb)

                phpMyAdmin

                DATABASES | USERS | PROCESSES
                Add a database
                Name	Users

                <div className="card-headers">
                    <div className="header-icon">
                        <FaBox className="main-icon" />
                    </div>
                    <h2 className="card-titless">Add New Service</h2>
                    <div className="card-subtitless">Fill in the details below</div>
                </div>

                <form onSubmit={handleSubmit} className="add-item-form">
                    {/* Notifications */}
                    {success && (
                        <div className="alert alert-success alert-dismissible fade show">
                            <i className="fas fa-check-circle me-2"></i>
                            {success}
                        </div>
                    )}
                    {error && (
                        <div className="alert alert-danger alert-dismissible fade show">
                            <i className="fas fa-exclamation-circle me-2"></i>
                            {error}
                        </div>
                    )}

                    <div className="form-grid">
                        {/* Product Name */}
                        <div className="form-group">
                            <label className="form-label">Service Name</label>
                            <input
                                type="text"
                                className="form-input"
                                placeholder="Enter service name"
                                value={product_name}
                                onChange={(e) => setProductName(e.target.value)}
                                required
                            />
                        </div>

                        {/* Product Cost */}
                        <div className="form-group">
                            <label className="form-label">Service Cost ($)</label>
                            <input
                                type="number"
                                className="form-input"
                                placeholder="0.00"
                                value={product_cost}
                                onChange={(e) => setProductCost(e.target.value)}
                                min="0"
                                step="0.01"
                                required
                            />
                        </div>

                        {/* Category */}
                        <div className="form-group">
                            <label className="form-label">Category</label>
                            <select
                                className="form-input"
                                value={product_category}
                                onChange={(e) => setProductCategory(e.target.value)}
                                required
                            >
                                <option value="">Select category</option>
                                {categories.map((category) => (
                                    <option key={category.value} value={category.value}>
                                        {category.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Image Upload */}
                        <div className="form-group full-width">
                            <label className="form-label">Service Image</label>
                            <div className="file-upload-wrapper">
                                <input
                                    type="file"
                                    className="form-input file-input"
                                    accept="image/*"
                                    onChange={(e) => setProductImage(e.target.files[0])}
                                    required
                                />
                                <span className="file-upload-text">
                                    {product_image ? product_image.name : "Choose image "}
                                </span>
                            </div>
                        </div>

                        {/* Description */}
                        <div className="form-group full-width">
                            <label className="form-label">Description</label>
                            <textarea
                                className="form-input textarea"
                                rows="4"
                                placeholder="Describe the service..."
                                value={product_description}
                                onChange={(e) => setProductDescription(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="submit-btnn"
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                                Adding Service...
                            </>
                        ) : (
                            <>
                                <i className="fas fa-plus me-2"></i>
                                Add Service
                            </>
                        )}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AddItemComponent;