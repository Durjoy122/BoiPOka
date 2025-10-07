
import { useParams , useLoaderData } from 'react-router-dom';
import { addToStoredDB } from '../../utility/addToDb';

import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'
const MySwal = withReactContent(Swal)


const BookDetails = () => {
    const {id} = useParams();
    const bookId = parseInt(id);
    const data = useLoaderData();
    const SingleBook = data.find(book => book.bookId === bookId);
    const {bookName , image} = SingleBook;
    const handleMarkAsRead = (bookId) => {
        MySwal.fire({
            title: "Added To List!",
            icon: "success",
            draggable: true
       });
       addToStoredDB(bookId);
    }
    return (
        <div className="mb-10">
            <h2 className="text-3xl font-bold text-center my-8">Book Details</h2>
            <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-4 border rounded-2xl p-4 shadow-lg bg-white">
                <div className="flex flex-col items-center md:w-1/2">
                    <img
                        src={image}
                        alt={bookName}
                        className="w-[400px] h-[580px] object-cover rounded-lg shadow-md mb-5"
                    />
                    <h3 className="text-2xl font-semibold mb-4 text-center">{bookName}</h3>
                    <div className="flex gap-3">
                        <button
                        onClick={() => handleMarkAsRead(bookId)}
                        className="px-5 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition"
                        >
                        Mark as Read
                        </button>
                        <button className="px-5 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition">
                        Add to WishList
                        </button>
                    </div>
                </div>
                <div className="md:w-1/2 flex flex-col justify-center space-y-4 text-gray-700">
                    <p className="text-lg">
                        <span className="font-semibold text-gray-900">Author:</span> {SingleBook.author}
                    </p>
                    <p className="text-lg leading-relaxed">
                        <span className="font-semibold text-gray-900">Category:</span> {SingleBook.category}
                    </p>
                    <p className="text-lg leading-relaxed line-clamp-12">
                        <span className="font-semibold text-gray-900">Description:</span> {SingleBook.review}
                    </p>

                </div>
            </div>
        </div>
    );
};

export default BookDetails;