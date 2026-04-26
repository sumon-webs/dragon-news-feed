import NewsDetailsCard from "@/components/news/NewsDetailsCard";
import { getDetailsById } from "@/lib/news";

export const metadata = {
    title: "Dragon News Feed | Details",
};


const NewsDetails = async ({ params }) => {
    const { id } = await params

    const datas = await getDetailsById(id)

    return (
        <div className=" grid grid-cols-12 container mx-auto  pt-12 gap-7">
            <div className=" col-span-1"></div>
            <div className=" col-span-9">
                {
                    datas.map(news => <NewsDetailsCard key={news.category_id} news={news} />)
                }
            </div>
            <div className=" col-span-2">
                log in
            </div>
        </div>
    );
};

export default NewsDetails;