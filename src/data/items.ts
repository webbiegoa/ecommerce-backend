const BASE_URL = process.env.BASE_URL || 'http://localhost:4000';
export const items = [
  { id: 1, name: 'Notebook', price: 120, imageUrl: `${BASE_URL}/images/notebook.jpg` },
  { id: 2, name: 'Pen Set', price: 220, imageUrl: `${BASE_URL}/images/penset.jpg` },
  { id: 3, name: 'Water Bottle', price: 350, imageUrl: `${BASE_URL}/images/waterbottle.jpg` },
  { id: 4, name: 'Backpack', price: 1499, imageUrl: `${BASE_URL}/images/backpack.jpg` },
  { id: 5, name: 'Headphones', price: 2599, imageUrl: `${BASE_URL}/images/headphones.jpg` }
];

export function findItemById(id: number) {
  return items.find((i) => i.id === id);
}
