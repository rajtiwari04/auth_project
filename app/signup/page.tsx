"use client";
import Link from "next/link";
import React from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
export default function Signup(){
    const[user,setuser]= React.useState({
        email:"",
        password:"",
        username:"",
    })
    const onsignup = async ()=>{

    }
    return(
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <h1>signup page</h1>
            <hr />
            <label htmlFor="username">username</label>
            <input className="p-1 border-gray-300 bg-white rounded-lg mb-4 text-black"
            id="username"
            type="text"
            value={user.username}
            onChange={(e)=>setuser({...user,username:e.target.value})}
            placeholder="username"
             />
              <label htmlFor="email">email</label>
            <input className="p-1 border-gray-300 bg-white rounded-lg mb-4 text-black"
            id="email"
            type="text"
            value={user.email}
            onChange={(e)=>setuser({...user,email:e.target.value})}
            placeholder="email"
             />
              <label htmlFor="password">password</label>
            <input className="p-1 border-gray-300 bg-white rounded-lg mb-4 text-black"
            id="password"
            type="text"
            value={user.password}
            onChange={(e)=>setuser({...user,password:e.target.value})}
            placeholder="password"
             />
            <button 
            onClick={onsignup}
            className="bg-gradient-to-r from-purple-500 to-blue-500 text-white font-semibold py-2.5 px-6 rounded-full shadow-md hover:from-blue-500 hover:to-purple-500 transform hover:scale-105 transition-all duration-300">
  Sign Up
  </button>
  <Link href="/login" >visit login page</Link>
        </div>
    )
}