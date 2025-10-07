import React, { Suspense} from 'react';
import Book from '../Book/Book';

const Books = ({data}) => {
    /*useEffect(()=>{
        fetch("booksData.json")
        .then(res => res.json())
        .then(data => setAllBooks(data))
    },[])*/
    //const bookPromise = fetch("booksData.json").then(res=>res.json());
    return (
        <div>
            <h1 className='text-3xl text-center p-6'>This is Books page</h1>
            <Suspense fallback={<div>Loading...</div>}>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {
                       data.map(SingleBook => <Book key={SingleBook.bookId} SingleBook={SingleBook}></Book>)
                    }
                </div>
            </Suspense>
        </div>
    );
};

export default Books;