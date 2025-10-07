import React from 'react';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import { useLoaderData } from 'react-router-dom';
import { getStoredBook } from "../../utility/addToDb";
import { useEffect , useState } from 'react';
import Book from '../Book/Book';


const ReadList = () => {
    const data = useLoaderData();
    const [readList, setReadList] = useState([]);
    const [sort, setSort] = useState("");
    useEffect(() => {
        const storedBookData = getStoredBook();
        const ConvertedStoredBooks = storedBookData.map(id => parseInt(id))
        const myReadList = data.filter(book => ConvertedStoredBooks.includes(book.bookId));
        setReadList(myReadList);
    }, [])
    const handleSort = (type) => {
        setSort(type);
        if(type === "pages") {
            const sortedByPage = [...readList].sort((a, b) => a.totalPages - b.totalPages);
            setReadList(sortedByPage);
        }
        if(type === "ratings") {
            const sortedByrating = [...readList].sort((a, b) => a.rating - b.rating);
            setReadList(sortedByrating);
        }

    }
    return (
        <div>
            <details className="dropdown">
                <summary className="btn m-1">Sort By: {sort ? sort : ""}</summary>
                <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
                    <li onClick={() => handleSort("ratings")}><a>Ratings </a></li>
                    <li onClick={() => handleSort("pages")}><a>Pages</a></li>
                </ul>
            </details>
            <Tabs>
                <TabList>
                <Tab>Read Book List</Tab>
                <Tab>My Wish List</Tab>
                </TabList>
                <h2>My Read Books is {readList.length}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                   {
                       readList.map(b => <Book key={b.bookId} SingleBook={b}></Book>)
                   }
                </div>
                <TabPanel>
                <h2>My Wish List</h2>
                </TabPanel>
           </Tabs>
        </div>
    );
};

export default ReadList;