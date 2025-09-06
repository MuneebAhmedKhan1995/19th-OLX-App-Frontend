// Mock API functions
export const api = {
  // Simulate API delay
  delay: (ms) => new Promise(resolve => setTimeout(resolve, ms || 500)),
  
  // Mock login API
  login: async (email, password) => {
    await api.delay();
    if (email === 'user@example.com' && password === 'password') {
      return {
        id: 1,
        name: 'John Doe',
        email: email
      };
    } else {
      throw new Error('Invalid credentials');
    }
  },
  
  // Mock register API
  register: async (userData) => {
    await api.delay();
    return {
      id: Math.floor(Math.random() * 1000),
      ...userData
    };
  },
  
  // Mock product API
  getProducts: async () => {
    await api.delay();
    return [
      {
        id: 1,
        title: 'iPhone 13 Pro Max',
        price: 999,
        category: 'electronics',
        description: 'Brand new iPhone 13 Pro Max, 256GB, Sierra Blue',
        image: 'https://via.placeholder.com/300',
        location: 'New York',
        seller: { id: 1, name: 'John Doe' },
        createdAt: new Date(),
      },
      {
        id: 2,
        title: '2018 Toyota Camry',
        price: 18500,
        category: 'cars',
        description: 'Low mileage, well maintained Toyota Camry',
        image: 'https://via.placeholder.com/300',
        location: 'Los Angeles',
        seller: { id: 2, name: 'Jane Smith' },
        createdAt: new Date(Date.now() - 86400000),
      }
    ];
  }
};