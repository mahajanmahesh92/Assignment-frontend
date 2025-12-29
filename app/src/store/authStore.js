import { create } from "zustand";
import { persist } from "zustand/middleware";

const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      token: null,
      login: async (username, password) => {
        const res = await fetch("https://dummyjson.com/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username, password }),
        //    credentials: 'include'
        });
        
        const data = await res.json();
        if (data.accessToken) set({ user: data, token: data.accessToken });
        else throw new Error(data.message);
      },
      logout: () => set({ user: null, token: null }),
    }),
    { name: "auth-storage",
         onRehydrateStorage: () => (state) => {
        console.log("Hydrated auth store!", state);
      },
     }
  )
);

export default useAuthStore;
