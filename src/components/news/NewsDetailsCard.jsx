import Link from "next/link";
import { FaArrowAltCircleLeft } from "react-icons/fa";
import { FaCircleArrowLeft } from "react-icons/fa6";

const NewsDetailsCard = ({ news }) => {
    const {
        title,
        author: { name, published_date, img },
        rating: { number, badge },
        total_view,
        thumbnail_url,
        image_url,
        details
    } = news;
    return (
        <div className="">
            <div className="border border-gray-400 rounded-2xl shadow-lg overflow-hidden bg-white">

                {/* Image */}
                <div className="relative">
                    <img
                        src={thumbnail_url}
                        alt="thumbnail"
                        className="w-full h-fit object-cover p-3 rounded-2xl"
                    />
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">

                    {/* Title */}
                    <h1 className="text-3xl font-bold leading-snug text-gray-800">
                        {title}
                    </h1>

                    {/* Details */}
                    <p className="text-gray-600 leading-relaxed">
                        {details}
                    </p>
                    <Link href={`/news/${news.category_id}`} className=" flex gap-2 items-center btn btn-error w-fit"> <FaCircleArrowLeft /> Back</Link>
                </div>
            </div>
        </div>
    );
};

export default NewsDetailsCard;