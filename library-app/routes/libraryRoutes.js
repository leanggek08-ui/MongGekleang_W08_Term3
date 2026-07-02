import express from 'express';
import {
  borrowBook,
  returnLoan,
  getMemberLoans,
  rateBook,
  getAverageRating,
} from '../controllers/libraryController.js';

const router = express.Router();

router.post('/loans', borrowBook);                          // post
router.put('/loans/:id/return', returnLoan);                 // put — mark a loan as returned
router.get('/members/:id/loans', getMemberLoans);            // get — all loans for a member
router.post('/books/:id/ratings', rateBook);                 // post — submit a rating for a book
router.get('/books/:id/ratings/average', getAverageRating);  // get — average rating for a book

export default router;