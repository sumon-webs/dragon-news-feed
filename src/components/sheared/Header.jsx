import Logo from "@/assets/logo.png"
import { format } from "date-fns";
import Image from "next/image";

const Header = () => {
    return (
        <div className=" text-center space-y-3 py-5">
            <Image className=" mx-auto" src={Logo} alt="Logo" />
            <p>Journalism Without Fear or Favour</p>
            <p>{format(new Date(), "EEEE, MMM dd, yyyy")}</p>
        </div>
    );
};

export default Header;