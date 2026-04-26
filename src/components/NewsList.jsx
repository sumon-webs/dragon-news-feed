import React from 'react';
import NewsCard from './news/NewsCard';

const NewsList = ({ newses }) => {
    return (
        <div>
            {
                newses.map(news => <NewsCard key={news._id} news={news} />)
            }
        </div>
    );
};

export default NewsList;