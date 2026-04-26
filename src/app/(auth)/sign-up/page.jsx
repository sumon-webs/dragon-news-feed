"use client"

import { authClient } from "@/app/lib/auth-client";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { toast } from "react-toastify";

const SignUpPage = () => {

    const [showPass, setShowPass] = useState(false)
    // const [preview, setPreview] = useState(null)

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const handleSignUp = async (data) => {
        const { data: res, error } = await authClient.signUp.email({
            name: data.name, // required
            email: data.email, // required
            password: data.password, // required
            image: data.text,
            callbackURL: "/",
        });

        if (res) {
            toast.success("Sign up success");
        }

        if (error) {
            toast.warning(error.message)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-gray-100 to-gray-200 px-4">
            <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8">

                <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
                    Create Account 🚀
                </h2>
                <p className="text-center text-gray-500 mb-6">
                    Sign up to get started
                </p>

                <form
                    className="space-y-4 border-b pb-8 border-gray-300"
                    onSubmit={handleSubmit(handleSignUp)}
                >

                    {/* Name */}
                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">
                            Name
                        </label>
                        <input
                            type="text"
                            placeholder="Enter your name"
                            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                            {...register('name', {
                                required: "Name is required",
                                minLength: {
                                    value: 2,
                                    message: "Name must be at least 2 characters"
                                }
                            })}
                        />
                        {errors.name && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.name.message}
                            </p>
                        )}
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">
                            Email
                        </label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                            {...register('email', {
                                required: "Email is required",
                                pattern: {
                                    value: /^\S+@\S+\.\S+$/,
                                    message: "Invalid email address"
                                }
                            })}
                        />
                        {errors.email && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.email.message}
                            </p>
                        )}
                    </div>

                    {/* Image Upload */}
                    <div className="space-y-1">
                        <label className="block text-sm font-medium text-gray-600">
                            Profile Image URL
                        </label>

                        <input
                            type="text"
                            placeholder="Enter image URL (https://example.com/image.jpg)"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                            {...register("text", {
                                required: "Image URL is required",
                                pattern: {
                                    value: /^(https?:\/\/.*\.(?:png|jpg|jpeg|gif|webp))$/i,
                                    message: "Enter a valid image URL",
                                },
                            })}
                        />
                    </div>

                    {/* Password */}
                    <div className="relative">
                        <label className="block text-sm font-medium text-gray-600 mb-1">
                            Password
                        </label>
                        <input
                            type={showPass ? "text" : "password"}
                            placeholder="Enter your password"
                            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                            {...register('password', {
                                required: "Password is required",
                                minLength: {
                                    value: 6,
                                    message: "Password must be at least 6 characters"
                                }
                            })}
                        />

                        <span
                            onClick={() => setShowPass(!showPass)}
                            className="absolute right-3 top-9 cursor-pointer text-gray-500"
                        >
                            {showPass ? <FaEyeSlash /> : <FaEye />}
                        </span>

                        {errors.password && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.password.message}
                            </p>
                        )}
                    </div>

                    <button type="submit" className="w-full bg-black text-white py-2 rounded-lg font-semibold hover:bg-gray-800 transition cursor-pointer">
                        Sign Up
                    </button>
                </form>

                <div className=" flex gap-1 justify-center pt-5 text-gray-600">
                    <p>You have a acount?</p>
                    <Link href="/log-in" className=" hover:underline">Log in</Link>
                </div>
            </div>
        </div>
    );
};

export default SignUpPage;