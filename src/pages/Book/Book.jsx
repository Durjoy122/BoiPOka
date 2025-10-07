import React from 'react';
import { FaStarHalfAlt } from "react-icons/fa";
import { Link } from 'react-router-dom';

const Book = ({SingleBook}) => {
    const { bookName, bookId, image,rating,category,tags,yearOfPublishing,publisher} = SingleBook;
    return (
        <Link to={`/bookDetails/${bookId}`}>
            <div className="card bg-base-100 w-96 shadow-sm p-6">
                <figure className="bg-gray-100 p-4 w-2/3 mx-auto">
                    <img className="h-[166px]"
                    src={image}
                    alt={bookName} />
                </figure>
                <div className="card-body">
                    <div className='flex justify-center gap-10'>
                        {
                           tags.map((tag, index) => <button key={index}>{tag}</button>)
                        }
                    </div>
                    <h2 className="card-title">
                        {bookName}
                        <div className="badge badge-secondary">{yearOfPublishing}</div>
                    </h2>
                    <p>Book by : {publisher}</p>
                    <div className='border-t-1 border-dashed'></div>
                    <div className="card-actions justify-end">
                        <div className="badge badge-outline">{category}</div>
                        <div className="badge badge-outline">{rating} <FaStarHalfAlt /></div>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default Book;