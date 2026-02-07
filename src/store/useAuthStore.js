import {create } from 'zustand'
import { axiosInstance } from '../lib/axios.js'
import {toast} from 'react-hot-toast'
export const useAuthStore = create((set)=>({
    authUser:null,
    isSigningUp:false,
    isLoggingIng:false,
    isUpdatingProfile:false,
    onlineUsers:[],

    isCheckingAuth:true,

    checkAuth: async ()=>{
        try {
            const res = await axiosInstance.get("/auth/check");
            set({authUser:res.data});
        } catch (error) {
            console.log("Error in checkAuth",error);
            set({authUser:null});
        }
        finally{
            set({isCheckingAuth:false});
        }
    },
    signup:async (data)=>{
        set({isSigningUp:true});
        try{
            const res = await axiosInstance.post("/auth/signup",data);
            console.log(res.data)
            set({authUser:res.data});
            toast.success("Account created successfully");
        }
        catch(error){
            console.log("Internal server Error",error);
            toast.error(error.response.data.message);
        }finally{
            set({isSigningUp:false});
        }
    },

    login: async (data)=>{
        set({isLogginIn:true});
        try {
            const res = await axiosInstance.post("/auth/login",data);
            set({authUser:res.data});
            toast.success("Logged in successfully");
        } catch (error) {
            console.log("Internal server Error",error);
            toast.error(error.response.data.message);
        }finally{
            set({isLogginIn:false});
        }
    },

    logout: async ()=>{
        try{
            await axiosInstance.post("/auth/logout");
            set({authUser:null});
            toast.success("Logout Sucessfully");
        }catch(error){
            toast.error(error.response.data.message);
        }
    },

    updateProfile: async (data)=>{
        set({isUpdatingProfile:true});
        try {
            const res = await axiosInstance.put("/auth/update-profile",data);
            set({authUser:res.data});
            toast.success("Profile Updated Successfully");
        } catch (error) {
            console.log("Error in updating the profile",error);
            toast.error("error.response.data.message");
        }finally{
            set({isUpdatingProfile:false});
        }
    },
    
}));