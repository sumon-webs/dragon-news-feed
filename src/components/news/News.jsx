import NewsCard from "@/components/news/NewsCard";
import { getCatagory, getNewsById } from "@/lib/news";
import Link from "next/link";

const News = async ({ params }) => {
   const catagorys = await getCatagory()



   const newses = await getNewsById("01")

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
               
               <div className=" space-y-8">
                  {
                     newses.map(news => <NewsCard key={news._id} news={news} />)
                  }
               </div>

            </div>

            <div className=" col-span-2">
               <h1 className=" font-bold text-2xl pb-7">Log in</h1>
            </div>
         </div>
      </div>
   );
};

export default News;