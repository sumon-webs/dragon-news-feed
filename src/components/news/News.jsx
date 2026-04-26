import NewsCard from "@/components/news/NewsCard";
import { getNewsById } from "@/lib/news";
import LeftSideBar from "./LeftSideBar";
import RightPart from "./RightPart";

const News = async () => {

   const newses = await getNewsById("01")

   return (
      <div >
         <div className=" container mx-auto grid grid-cols-12 gap-15">
            <div className=" col-span-2">
               <LeftSideBar id={"01"} />
            </div>

            <div className=" col-span-8 ">
               <h1 className=" font-bold text-2xl pb-7">Dragon news</h1>

               <div className=" space-y-8">
                  {
                     newses.map(news => <NewsCard key={news._id} news={news} />)
                  }
               </div>

            </div>

            <div className=" col-span-2">
               <h1 className=" font-bold text-2xl pb-7">Log in</h1>
               <RightPart />
            </div>
         </div>
      </div>
   );
};

export default News;