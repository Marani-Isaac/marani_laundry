// Laundry service products with pricing
export const laundryProducts = [
    // Clothing Items
    {
        id: 1,
        name: 'T-Shirt',
        type: 'Clothes',
        price: 150,
        description: 'Casual t-shirt washing and ironing',
        category: 'clothing',
    },
    {
        id: 2,
        name: 'Dress Shirt',
        type: 'Clothes',
        price: 250,
        description: 'Professional dress shirt dry cleaning',
        category: 'clothing',
    },
    {
        id: 3,
        name: 'Jeans',
        type: 'Clothes',
        price: 200,
        description: 'Denim jeans washing and finishing',
        category: 'clothing',
    },
    {
        id: 4,
        name: 'Trousers',
        type: 'Clothes',
        price: 250,
        description: 'Formal trousers dry cleaning and pressing',
        category: 'clothing',
    },
    {
        id: 5,
        name: 'Suit',
        type: 'Clothes',
        price: 800,
        description: 'Complete suit dry cleaning',
        category: 'clothing',
    },
    {
        id: 6,
        name: 'Jacket',
        type: 'Clothes',
        price: 350,
        description: 'Winter jacket cleaning',
        category: 'clothing',
    },
    {
        id: 7,
        name: 'Sweater',
        type: 'Clothes',
        price: 200,
        description: 'Wool sweater delicate wash',
        category: 'clothing',
    },
    {
        id: 8,
        name: 'Skirt',
        type: 'Clothes',
        price: 200,
        description: 'Skirt cleaning and pressing',
        category: 'clothing',
    },

    // Shoes
    {
        id: 9,
        name: 'Formal Shoes',
        type: 'Shoes',
        price: 300,
        description: 'Dress shoe cleaning and polishing',
        category: 'shoes',
    },
    {
        id: 10,
        name: 'Sneakers',
        type: 'Shoes',
        price: 250,
        description: 'Athletic sneaker cleaning',
        category: 'shoes',
    },
    {
        id: 11,
        name: 'Sandals',
        type: 'Shoes',
        price: 150,
        description: 'Sandal cleaning and maintenance',
        category: 'shoes',
    },
    {
        id: 12,
        name: 'Boots',
        type: 'Shoes',
        price: 350,
        description: 'Boot cleaning and waterproofing',
        category: 'shoes',
    },

    // Bedding & Linens
    {
        id: 13,
        name: 'Bed Sheet Set',
        type: 'Bedding',
        price: 400,
        description: 'Complete bed sheet set washing and pressing',
        category: 'bedding',
    },
    {
        id: 14,
        name: 'Duvet Cover',
        type: 'Bedding',
        price: 300,
        description: 'Duvet cover dry cleaning',
        category: 'bedding',
    },
    {
        id: 15,
        name: 'Pillow Cases',
        type: 'Bedding',
        price: 200,
        description: 'Set of pillow cases washing',
        category: 'bedding',
    },
    {
        id: 16,
        name: 'Blanket',
        type: 'Bedding',
        price: 350,
        description: 'Heavy blanket cleaning',
        category: 'bedding',
    },

    // Special Items
    {
        id: 17,
        name: 'Towel',
        type: 'Accessories',
        price: 100,
        description: 'Towel washing and fluffing',
        category: 'accessories',
    },
    {
        id: 18,
        name: 'Curtains',
        type: 'Accessories',
        price: 500,
        description: 'Curtain dry cleaning and steaming',
        category: 'accessories',
    },
    {
        id: 19,
        name: 'Delicate Garment',
        type: 'Special',
        price: 400,
        description: 'Silk or lace garment gentle cleaning',
        category: 'special',
    },
    {
        id: 20,
        name: 'Leather Item',
        type: 'Special',
        price: 600,
        description: 'Leather jacket or coat cleaning',
        category: 'special',
    },
];

// Pricing tiers based on quantity
export const getPriceForQuantity = (basePrice, quantity) => {
    // Bulk discount: 10% off if ordering 5+ items, 15% off if 10+
    if (quantity >= 10) {
        return basePrice * 0.85;
    } else if (quantity >= 5) {
        return basePrice * 0.90;
    }
    return basePrice;
};

// Calculate total cost
export const calculateTotalCost = (items) => {
    return items.reduce((total, item) => {
        return total + (item.price * item.quantity);
    }, 0);
};

// Calculate cost with tax
export const calculateCostWithTax = (subtotal, taxRate = 0.10) => {
    return subtotal * (1 + taxRate);
};
