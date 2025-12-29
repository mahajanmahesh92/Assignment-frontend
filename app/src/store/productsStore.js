
import { create } from "zustand";

const useProductsStore = create((set) => ({
  products: [],
  total: 0,
  page: 0,
  limit: 10,

  fetchProducts: async (page = 0, search = "", category = "") => {
    const skip = page * 10;
    let url = "";

    if (category) {
      url = `https://dummyjson.com/products/category/${category}?limit=10&skip=${skip}`;
    } else if (search) {
      url = `https://dummyjson.com/products/search?q=${search}`;
    } else {
      url = `https://dummyjson.com/products?limit=10&skip=${skip}`;
    }

    const res = await fetch(url);
    const data = await res.json();

    set({
      products: data.products,
      total: data.total,
      page,
    });
  },
}));

export default useProductsStore;
