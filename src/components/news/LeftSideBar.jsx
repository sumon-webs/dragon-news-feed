import { getCatagory } from "@/lib/news";
import Link from "next/link";


const LeftSideBar = async ({ id }) => {
    const catagorys = await getCatagory()

    return (
        <div>
            <h1 className=" font-bold text-2xl pb-7">Catagoy</h1>
            <div className=" space-y-2 ">
                {
                    catagorys.map(category => {
                        return (
                            <div key={category.category_id}>
                                <Link className={` btn w-full
                                ${id === category.category_id && 'btn-primary'}
                                `} href={`/news/${category.category_id}`} >{category.category_name}</Link>
                            </div>
                        )
                    })
                }
            </div>
        </div>
    );
};

export default LeftSideBar;