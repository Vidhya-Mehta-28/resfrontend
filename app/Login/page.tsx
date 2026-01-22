'use client'

import { useRouter } from 'next/navigation';
import React, { useState } from 'react'
import Dashboard from '../Dashboard/page';
import Link from 'next/link';

function Login() {

    const router = useRouter();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    async function handleData(e: React.FormEvent) {
        e.preventDefault();
        const LOGIN_API = "http://localhost:5000/api/login";

        const res = await fetch(LOGIN_API, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
        });

        const data = await res.json();
        localStorage.setItem("token", data.token); // ← THIS is JWT


        router.push("/Dashboard");
    }
    return (
        <div className='grid grid-cols-3'>
            <form onSubmit={handleData} className='flex flex-col col-start-2'>
                <input
                    name='email'
                    type='email'
                    value={email}
                    placeholder='Email'
                    className='border border-black m-5'
                    onChange={(e) => setEmail(e.target.value)}
                />
                <input
                    name='password'
                    type='password'
                    value={password}
                    placeholder='password'
                    className='border border-black m-5'
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button
                    type="submit"
                    className='text-blue-500 bg-blue-200 m-5 p-3'
                    onClick={handleData}
                    
                >
                 login and go
                 to Dashboard
                 <Link href="/Dashboard">Dashboard</Link>   
                </button>
            </form>
        </div>
    )
}

export default Login