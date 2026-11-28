
import { books, members } from "./data.js";

function getBookById(id) {
    let book = books.find(book => { return book.id == id });
    return 'Title : ' + book.title +
        ' category : ' + book.category +
        ' statu : ' + book.status;
}

// console.log(getBookById(2));

function getBooksByCategory(category) {
    let booksFiltred = books.filter(book => {return book.category == category});
    return booksFiltred;
}



function displayBooks(books) {
    books.forEach(book =>{ 
        console.log(
            'Title : ' + book.title +
        ' category : ' + book.category +
        ' statu : ' + book.status
        );
        
    })
}

function getAvailableBooks() {
    const availableBooks = books.filter(book =>{ return book.status == 'Disponible'})
    return availableBooks
}
function countBooksByStatus(status) {
    let booksFiltredByStatus = books.filter(book => {return book.status == status})
    let count = booksFiltredByStatus.length
    return count
}
// console.log(countBooksByStatus('Emprunté'));

function getActiveLoans(members) {
    const activsLoans = members.filter(member =>{return member.status == 'En cours'});
    return activsLoans;
}

console.log(getActiveLoans(members));
