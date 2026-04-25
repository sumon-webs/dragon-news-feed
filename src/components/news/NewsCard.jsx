import Image from "next/image";
import Link from "next/link";
import { HiOutlineShare, HiOutlineBookmark } from "react-icons/hi";

const NewsCard = ({ news }) => {
    const { _id,title, thumbnail_url, details, author, rating, total_view } = news;

    return (
        <div className="border rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition bg-white">

            {/* Header */}
            <div className="flex items-center justify-between p-3 bg-gray-100">
                <div className="flex items-center gap-3">
                    <Image
                        src={author.img}
                        width={40}
                        height={40}
                        alt="Author"
                        className="rounded-full object-cover"
                    />
                    <div>
                        <p className="text-sm font-semibold">{author.name}</p>
                        <p className="text-xs text-gray-500">
                            {new Date(author.published_date).toDateString()}
                        </p>
                    </div>
                </div>

                <div className="flex gap-3 text-gray-600 text-xl">
                    <HiOutlineShare className="cursor-pointer hover:text-black" />
                    <HiOutlineBookmark className="cursor-pointer hover:text-black" />
                </div>
            </div>

            {/* Title */}
            <h3 className="px-4 pt-4 text-lg md:text-xl font-bold line-clamp-2">
                {title}
            </h3>

            {/* Image */}
            <div className="relative w-full h-52 md:h-72">
                <Image
                    src={thumbnail_url}
                    alt="News"
                    fill
                    className="object-cover p-3 rounded-2xl"
                />
            </div>

            {/* Content */}
            <div className="p-4 space-y-2">
                <p className="text-sm text-gray-600 line-clamp-3">
                    {details}
                </p>

                <Link href={`/news/newsdetails/${_id}`} className="text-blue-500 text-sm font-medium hover:underline">
                    Read more...
                </Link>

                {/* Footer */}
                <div className="flex items-center justify-between pt-3 text-sm text-gray-500">
                    <p>⭐ {rating.number}</p>
                    <p>👁 {total_view}</p>
                </div>
            </div>
        </div>
    );
};

export default NewsCard;