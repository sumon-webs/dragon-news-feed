"use client"
import Link from "next/link";
import { usePathname } from "next/navigation";

const NavLink = ({href, children}) => {
    const pathName = usePathname()

    const isActive = pathName === href;

    return (
        <div>
            <Link
            className={`${isActive && 'border-b'}`}
            href={href}>{children}</Link>
        </div>
    );
};

export default NavLink;