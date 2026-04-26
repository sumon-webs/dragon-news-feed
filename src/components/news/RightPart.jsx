"use client"

import { authClient } from "@/app/lib/auth-client";
import { FaGoogle, FaGithub } from "react-icons/fa";

const SocialLogin = () => {

    const handeGoogleLogin = async () => {
        const data = await authClient.signIn.social({
            provider: "google",
        });
        // console.log(data)
    }
    const handeGithubLogin = async () => {
        const data = await authClient.signIn.social({
            provider: "github"
        })
        // console.log(data)
    }

    return (
        <div className="space-y-3 w-full max-w-sm">

            {/* Google Login */}
            <button className="flex items-center justify-center gap-3 w-full border border-gray-300 py-2 rounded-md hover:bg-gray-100 transition">
                <FaGoogle className="text-red-500 text-xl" />
                <span
                    onClick={handeGoogleLogin}
                    className=" cursor-pointer">Login with Google</span>
            </button>

            {/* GitHub Login */}
            <button className="flex items-center justify-center gap-3 w-full border border-gray-300 py-2 rounded-md hover:bg-gray-900 hover:text-white transition">
                <FaGithub className="text-xl" />
                <span
                    onClick={handeGithubLogin}
                    className=" cursor-pointer">Login with GitHub</span>
            </button>

        </div>
    );
};

export default SocialLogin;