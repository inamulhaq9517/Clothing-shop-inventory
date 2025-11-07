import api from './api';

// 1. CREATE: This now sends FormData
const createItem = (itemData: FormData) => { // <-- Changed type to FormData
  return api.post('/inventory', itemData);
};

// 2. READ (All): No change
const getAllItems = () => {
  return api.get('/inventory');
};

// 3. READ (One): No change
const getItemById = (itemId: string) => {
  return api.get(`/inventory/${itemId}`);
};

// 4. UPDATE: This now sends FormData
const updateItem = (itemId: string, itemData: FormData) => { // <-- Changed type to FormData
  return api.put(`/inventory/${itemId}`, itemData);
};

// 5. DELETE: No change
const deleteItem = (itemId: string) => {
  return api.delete(`/inventory/${itemId}`);
};

// ... (export)
const inventoryService = {
  createItem,
  getAllItems,
  getItemById,
  updateItem,
  deleteItem,
};

export default inventoryService;