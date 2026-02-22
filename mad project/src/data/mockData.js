export const MENU_ITEMS = [
    {
        id: '1',
        name: 'Chicken Pulao',
        description: 'Basmati rice cooked with succulent chicken and aromatic Saffron spices.',
        price: 750,
        category: 'Rice',
        image: 'https://images.unsplash.com/photo-1589187151032-573a91317445?q=80&w=800',
    },
    {
        id: '10',
        name: 'Chicken Karahi (Full)',
        description: 'Traditional Desi Chicken Karahi cooked with ginger, garlic, and fresh tomatoes.',
        price: 1800,
        category: 'Karahi',
        image: 'https://images.unsplash.com/photo-1606471191009-63994c53433b?q=80&w=800',
    },
    {
        id: '11',
        name: 'Mutton Karahi (Half)',
        description: 'Succulent mutton pieces cooked in a wok with green chilies and spices.',
        price: 1500,
        category: 'Karahi',
        image: 'https://images.unsplash.com/photo-1545231027-63b3b1eca9f5?q=80&w=800',
    },
    {
        id: '12',
        name: 'White Chicken Karahi',
        description: 'Creamy and mild Chicken Karahi made with yogurt and black pepper.',
        price: 950,
        category: 'Karahi',
        image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?q=80&w=800',
    },
    {
        id: '15',
        name: 'Shinwari Mutton Karahi',
        description: 'Peshawari style Karahi cooked in animal fat with minimal spices.',
        price: 1600,
        category: 'Karahi',
        image: 'https://images.unsplash.com/photo-1601050690597-df056fb01793?q=80&w=800',
    },
    {
        id: '16',
        name: 'Chicken Peshawari Karahi',
        description: 'Spicy Karahi with a thick gravy of tomatoes and green chilies.',
        price: 900,
        category: 'Karahi',
        image: 'https://images.unsplash.com/photo-1626777552726-4a6b547b4e5d?q=80&w=800',
    },
    {
        id: '2',
        name: 'Chicken Seekh Kabab',
        description: 'Spiced minced chicken skewers grilled to perfection (4 pieces).',
        price: 450,
        category: 'BBQ',
        image: 'https://images.unsplash.com/photo-1627308595186-e6bb36712645?q=80&w=800',
    },
    {
        id: '3',
        name: 'Beef Chapli Kabab',
        description: 'Peshawari style spicy beef patties grilled on a flat tawa.',
        price: 350,
        category: 'BBQ',
        image: 'https://images.unsplash.com/photo-161274100589-9828e1247071?q=80&w=800',
    },
    {
        id: '4',
        name: 'Chicken Tikka',
        description: 'Quarter chicken marinated in traditional spices and charbroiled.',
        price: 280,
        category: 'BBQ',
        image: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?q=80&w=800',
    },
    {
        id: '13',
        name: 'Fresh Garden Salad',
        description: 'Chopped onions, tomatoes, cucumbers with Lemon.',
        price: 100,
        category: 'Sides',
        image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800',
    },
    {
        id: '14',
        name: 'Zeera Raita',
        description: 'Whisked yogurt with cumin seeds and mild spices.',
        price: 80,
        category: 'Sides',
        image: 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?q=80&w=400',
    },
    {
        id: '6',
        name: 'Lassi',
        description: 'Traditional Punjabi yogurt-based drink.',
        price: 150,
        category: 'Drinks',
        image: 'https://images.unsplash.com/photo-1626202348347-162df9824653?q=80&w=800',
    },
    {
        id: '7',
        name: 'Pakola',
        description: 'Classic Pakistani green cream soda.',
        price: 80,
        category: 'Drinks',
        image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=800',
    },
];

export const TABLES = [
    { id: '1', name: 'Table 1', capacity: 2, status: 'Available', location: 'Hall' },
    { id: '2', name: 'Table 2', capacity: 4, status: 'Occupied', location: 'Hall' },
    { id: '3', name: 'Table 3', capacity: 4, status: 'Available', location: 'Terrace' },
    { id: '4', name: 'Table 4', capacity: 6, status: 'Reserved', location: 'Hall' },
    { id: '5', name: 'Table 5', capacity: 2, status: 'Available', location: 'Garden' },
];

export const ORDERS = [
    {
        id: '101',
        userId: 'user1',
        items: [
            { id: '1', name: 'Chicken Pulao', price: 750, quantity: 1 },
            { id: '7', name: 'Pakola', price: 80, quantity: 2 },
        ],
        total: 1010,
        status: 'Pending',
        date: '2023-10-27 12:30',
    },
];

export const REVIEWS = [
    { id: '1', userId: 'user1', rating: 5, comment: 'Best Pulao in town!', date: '2023-10-26' },
];

