 import { getBooks } from '../data/Library';
import { Book } from './Book';

export const BookList = () => {
    console.log('in book list');
    const books = getBooks();
    console.log(books);
    return (<>
        <h1>welcome to the library😊</h1>
        <ul>
            {books.map(b => <Book key={b.id} book={b} />)}
        </ul>
    </>)
}


