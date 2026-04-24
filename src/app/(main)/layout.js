import Header from "@/components/sheared/Header";
import NavBar from "@/components/sheared/NavBar";

const MainLayout = ({children}) => {
    return (
        <div>
            <Header/>
            <NavBar/>
            {children}
        </div>
    );
};

export default MainLayout;