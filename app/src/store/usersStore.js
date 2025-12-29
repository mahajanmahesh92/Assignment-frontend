import { create } from "zustand";

const useUsersStore = create((set) => ({
  users: [],
  total: 0,
  page: 0,
  limit: 10,
  fetchUsers: async (page=0, search="") => {
    const skip = page * 10;
    
    const url = search
      ? `https://dummyjson.com/users/search?q=${search}`
      : `https://dummyjson.com/users?limit=10&skip=${skip}`;
    const res = await fetch(url);
    const data = await res.json();
    set({ users: data.users, total: data.total, page });
  },
}));

export default useUsersStore;
