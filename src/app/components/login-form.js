'use client';
import React, { useState } from "react";
import { useRouter } from "next/navigation";
export default function LoginForm() {
    const router = useRouter();
    const [username,setUsername] = useState("");
    const [password,setPassword] = useState("");
    function handleUsernameChange(e){
        setUsername(e.target.value);
        console.log(e.target.value);
        }
    function handlePasswordChange(e){
        setPassword(e.target.value);
        console.log(e.target.value);
        }
    function handleLogin(){
        if(username === "aryan" && password === "123456"){
            router.push("./profile");
        }
        else alert("Wrong username and password")
    }
  return (
    <>
    <h1>Login</h1>
    <input 
    onChange = {handleUsernameChange} 
    value = {username} 
    type = "text" 
    id = "username" 
    placeholder="Username" 
    className = "login"
    />
    <br></br>
    <input onChange = {handlePasswordChange} 
    value = {password} 
    type = "password" 
    id = "password" 
    placeholder="Password" 
    className = "login"
    />
    <br></br>
    <button 
    onClick={handleLogin} 
    id="login-button">
        Login
        </button>
    </>
  );
}