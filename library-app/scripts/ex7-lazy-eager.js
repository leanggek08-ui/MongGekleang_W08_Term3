import { LibraryBook } from "../models";

const members = await LibraryMember.findAll({
  include: { model: LibraryBook, as: 'BorrowedBooks' },   // include
});

for (const member of members) {
  const books = member.BorrowedBooks;    // .BorrowedBooks  (property added by eager loading)
  console.log(`${member.firstName}:`, books.map(b => b.title));
}

const duneReaders = await LibraryMember.findAll({
  include: {
    model: LibraryBook,                            // LibraryBook
    as: 'BorrowedBooks',
    where: { title: 'Dune' },               // 'Dune'
  },
});

console.log(duneReaders.map(m => m.firstName));