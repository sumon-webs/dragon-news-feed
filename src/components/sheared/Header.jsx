import Logo from "@/assets/logo.png"
import { format } from "date-fns";
import Image from "next/image";
import Marquee from "react-fast-marquee";

const Header = () => {
    return (
        <div className=" container mx-auto text-center space-y-3 py-8">
            <Image className=" mx-auto" src={Logo} alt="Logo" />
            <p>Journalism Without Fear or Favour</p>
            <p>{format(new Date(), "EEEE, MMM dd, yyyy")}</p>

            <div className=" mt-12 flex p-2 bg-base-200">
                <button className=" btn btn-error">Latest</button>
                <Marquee pauseOnHover >Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium sequi odit corrupti, distinctio alias esse, expedita soluta, voluptatem eligendi numquam maxime similique minus.</Marquee>
            </div>
        </div>
    );
};

export default Header;