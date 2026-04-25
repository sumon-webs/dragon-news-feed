import { FaUser } from "react-icons/fa";
import NavLink from "./NavLink";
import GithubIcon from '@/assets/user.png'
import Image from "next/image";

const NavBar = () => {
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
                <Image src={GithubIcon} alt="github"></Image>
                <button className=" btn btn-active">Login</button>
            </div>
        </div>
    );
};

export default NavBar;