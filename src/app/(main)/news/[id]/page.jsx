import LeftSideBar from "@/components/news/LeftSideBar";
import NewsList from "@/components/NewsList";
import {  getNewsById } from "@/lib/news";
import { Suspense } from "react";

const NesByCategoty = async ({ params }) => {

    const { id } = await params;

    const newses = await getNewsById(id)

    return (
        <div >
            <div className=" container mx-auto grid grid-cols-12 gap-15">
                <div className=" col-span-2">
                    <LeftSideBar id={id}/>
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
                            : <Suspense fallback={
                                <div className="flex justify-center items-center h-40">
                                    <p className="text-gray-400">Loading news...</p>
                                </div>
                            }><div className=" space-y-8">
                                    {
                                        <NewsList newses={newses}/>
                                    }
                                </div>
                            </Suspense>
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