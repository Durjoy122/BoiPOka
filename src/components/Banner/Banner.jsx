import React from 'react';
import bookimage from '../../assets/books.jpg';

const Banner = () => {
    return (
        <div className="hero bg-base-200 min-h-screen">
            <div className="hero-content flex-col lg:flex-row">
                <img className="max-w-sm rounded-lg shadow-2xl"
                    src={bookimage}
                    alt="Books"
                />
                <div className="lg:ml-10 text-center lg:text-left">
                    <h1 className="text-5xl font-bold">Discover Your Next Favorite Book!</h1>
                    <p className="py-6 text-lg text-gray-600">
                        Explore a wide variety of books across genres. Whether you love fiction, self-help, or fantasy — we’ve got something special for you.
                    </p>
                    <button className="btn btn-primary">Get Started</button>
                </div>
            </div>
        </div>
    );
};

export default Banner;