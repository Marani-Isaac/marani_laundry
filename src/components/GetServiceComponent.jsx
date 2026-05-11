import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const GetService = ({ addToCart }) => {
  const [item, setItem] = useState([])
  const [loading, setLoading] = useState("")
  const [error, setError] = useState("")
  const [searchTerm, setSearchTerm] = useState("")
  const [addedMessage, setAddedMessage] = useState("")
  const img_url = "https://wmarani.alwaysdata.net/static/images/"
  const navigate = useNavigate()
  //  function to get products friom te database 
  const getservice = async () => {
    // updating thne loading message 
    setLoading("Please wait, we're retrieving the products......" && (

      <div className="loader">
        <div className="glitch" data-glitch="Loading...">Loading...</div>
      </div>

    ))
    // connectio axios to flask api to fetc data from the database 
    try {
      const response = await axios.get("https://wmarani.alwaysdata.net/api/get_services")
      console.log(response.data)

      setLoading("")
      setItem(response.data)

    } catch (error) {
      setLoading("")
      setError(error.message)
    }
  }
  useEffect(() => {
    getservice()
  }, [])
  // filter prodcuts based on search item 
  const filteredProducts = Array.isArray(item)
    ? item.filter(product =>
      product.item_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.item_service?.toLowerCase().includes(searchTerm.toLowerCase())
    )
    : []

  return (
    <div className='row'>
      <h3>Services We Offer</h3>
      <ul >
        <li><b>Washing</b></li>
        <li><b>Dry Cleaning</b></li>
        <li><b>Ironing & Folding</b></li>
        <li><b>PickUps & Deliveries</b></li>
      </ul>
      {loading}
      {error}
      {/* search input  */}
      <div className='justify-content-center row mb-4'>
        <div className='col-md-6'>
          <input type="text" className="form-inpud" placeholder='I am looking for...'
            value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
        </div>
      </div>
      {/* mapping the card to all the products */}
      {addedMessage && (
        <div className="alert alert-success text-center mb-4">
          {addedMessage}
        </div>
      )}
      {filteredProducts.length > 0 ? (
        filteredProducts.map((product) => (

          <div className="col-md-4 justify-content-center mb-3" key={product.id}>
            <div className="card shadow bg-dark">
              <div className="card-header text-info text-center">
                <h5>{product.item_name}</h5>
              </div>

              <div className="card-body">
                <img
                  src={img_url + product.item_image}
                  alt={product.item_name}
                  className='item_image'
                  height={"500px"}
                  width={"400px"}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://via.placeholder.com/300x200?text=No+Image';
                    console.log("Failed to load image:", product.item_image);
                  }}
                />
              </div>

              <div className="card-footer text-info">
                <span className='span text-light'>NewBrand</span>

                <p>{product.item_service}</p>

                <p className='text'>
                  Cost <br />
                  Kes: {product.service_cost}
                </p>

                <button
                  className='gradient-button btn-dark mt-2 w-100'
                  onClick={() => {
                    const cartItem = {
                      id: product.id,
                      name: product.item_name,
                      type: product.item_category,
                      price: Number(product.service_cost),
                      quantity: 1,
                      description: product.item_service,
                      image: product.item_image,
                    }
                    addToCart(cartItem)
                    setAddedMessage(`${product.item_name} added to cart.`)
                    setTimeout(() => setAddedMessage(""), 2500)
                  }}
                >
                  Add to Cart
                </button>
                <button
                  className='gradient-button btn-outline-light mt-2 w-100'
                  onClick={() => {
                    addToCart({
                      id: product.id,
                      name: product.item_name,
                      type: product.item_category,
                      price: Number(product.service_cost),
                      quantity: 1,
                      description: product.item_service,
                      image: product.item_image,
                    })
                    navigate('/checkout')
                  }}
                >
                  Buy Now
                </button>
                <button
                  className='gradient-button btn-secondary mt-2 w-100'
                  onClick={() => navigate('/cart')}
                >
                  View Cart
                </button>
              </div>
            </div>
          </div>
        ))
      ) : (
        <h5 className="text-center text-secondary">No services found.</h5>
      )}
    </div>
  )
}

export default GetService

