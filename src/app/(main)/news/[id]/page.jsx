import NewsCard from "@/components/news/NewsCard";
import { getCatagory, getNewsById } from "@/lib/news";
import Link from "next/link";

const NesByCategoty = async ({ params }) => {
    const catagorys = await getCatagory()


    const { id } = await params;

    const newses = await getNewsById(id)

    return (
        <div >
            <div className=" container mx-auto grid grid-cols-12 gap-15">
                <div className=" col-span-2">
                    <h1 className=" font-bold text-2xl pb-7">Catagoy</h1>
                    <div className=" space-y-2 ">
                        {
                            catagorys.map(category => {
                                return (
                                    <Link className="  block btn" href={`/news/${category.category_id}`} key={category.category_id}>{category.category_name}</Link>
                                )
                            })
                        }
                    </div>
                </div>

                <div className=" col-span-8 ">
                    <h1 className=" font-bold text-2xl pb-7">Dragon news</h1>
                    {
                        newses.length === 0
                            ? <div className="flex flex-col items-center justify-center h-48 bg-gray-50 rounded-xl border border-dashed border-gray-300">
                                <p className="text-gray-500 text-base font-semibold">
                                    No news found
                                </p>
                                <p className="text-gray-400 text-sm mt-1">
                                    Please check back later
                                </p>
                            </div>
                            : <div className=" space-y-8">
                                {
                                    newses.map(news => <NewsCard key={news._id} news={news} />)
                                }
                            </div>
                    }

                </div>

                <div className=" col-span-2">
                    <h1 className=" font-bold text-2xl pb-7">Log in</h1>
                </div>
            </div>
        </div>
    );
};

export default NesByCategoty;