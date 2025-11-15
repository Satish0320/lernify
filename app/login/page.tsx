'use client';

import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function LoginPage() {

    const [form, setForm] = useState({ email: "", password: "", role: "STUDENT" });
    const [error, setError] = useState("");
    const router = useRouter()

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleLSubmit = async () => {
        const res = await signIn("credentials", {
            ...form,
            redirect: false
        })

        if (res?.ok) {
            router.push("/")
        } else {
            setError("Invalid Email and Password or Role")
        }
    }

    const handleGoogleSignIn = async () => {
        await signIn("google", { callbackUrl: "/" })
    }

    return (
        <div className='min-h-screen flex items-center justify-center bg-gray-100 p-4'>
            <div className='bg-white p-6 rounded shadow w-full max-w-sm space-y-4'>
                <h2 className='font-bold text-xl text-center text-black'>Login</h2>
                <input type="email"
                    name='email'
                    placeholder='Email'
                    value={form.email}
                    onChange={handleChange}
                    className='w-full text-black border rounded p-2'
                />
                <input type="password"
                    name='password'
                    value={form.password}
                    onChange={handleChange}
                    placeholder='Password'
                    className='w-full rounded text-black p-2 border'
                />
                <select
                    name='role'
                    value={form.role}
                    onChange={handleChange}
                    className='w-full rounded text-black p-2 border'
                >
                    <option value="STUDENT">Student</option>
                    <option value="TEACHER">Teacher</option>
                </select>

                {error && <p className='text-red-400'> {error} </p>}
                <button onClick={handleLSubmit}
                    className='bg-blue-500 text-white hover:bg-blue-700 p-2 w-full'
                >
                    Login
                </button>
                <hr className='my-4 border-t border-gray-300' />
                <button
                    onClick={handleGoogleSignIn}
                    className="bg-blue-500 text-white px-4 py-2 rounded w-full hover:bg-blue-700"
                >Sign in with Google</button>
            </div>
        </div>
    );
}
