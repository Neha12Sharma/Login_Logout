import { create } from "zustand";

export const useUser = create((set) => ({
    user:null,
    isAuthenticated : false,
    login:(userData) => set({user:userData,isAuthenticated:true}),
    logout : () => set({user:null,isAuthenticated:false})
}));