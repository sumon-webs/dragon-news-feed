"use client"

import { FaUser } from "react-icons/fa";
import NavLink from "./NavLink";
import GithubIcon from '@/assets/user.png'
import Image from "next/image";
import Link from "next/link";
import { authClient, useSession } from "@/app/lib/auth-client";
import { useRouter } from "next/navigation";

const NavBar = () => {
    const router = useRouter()
    const { data, isPending } = useSession()

    const handleSignOut = async () => {
        await authClient.signOut({
            fetchOptions: {
                onSuccess: () => {
                    router.push("/");
                },
            },
        });
    }

    return (
        <div className=" container mx-auto flex justify-between ">
            <div></div>
            <div>

                <ul className=" flex gap-3">
                    <NavLink href='/'>Home</NavLink>
                    <NavLink href='/about'>About</NavLink>
                    <NavLink href='/cereer'>Cereer</NavLink>
                </ul>
            </div>
            <div className=" flex gap-4 items-center">
                {
                    data
                        ? <div className=" flex gap-3 items-center">
                            <p>{data?.user?.name}</p>
                            <Image src={data?.user?.image} width={30} height={30} alt="github"
                            className=" rounded-full"
                            ></Image>
                            <button onClick={handleSignOut} className=" btn btn-primary">Log out</button>
                        </div>
                        : <Link href={"/log-in"}>
                            <button className=" btn btn-primary">Login</button>
                        </Link>
                }


            </div>
        </div>
    );
};

export default NavBar;