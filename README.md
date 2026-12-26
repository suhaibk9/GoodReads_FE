# Book Nest

A Goodreads-style React app for browsing books and sorting them into shelves.

**Live demo:** https://good-reads-fe.vercel.app

## Features

- **User Authentication** - Sign up, sign in, and secure logout
- **Dashboard** - Browse books, search by title or author, and filter by genre
- **Book Details** - View detailed information about each book
- **Bookshelves** - Organize books into shelves:
  - Currently Reading
  - Want to Read
  - Read
- **Custom Shelves** - Create your own shelves
- **Add/Remove Books** - Easily manage your book collections
- **Responsive Design** - Works great on desktop and mobile

## Tech Stack

- **Frontend**: React 19 + Vite
- **State Management**: Redux Toolkit
- **Routing**: React Router v7
- **Styling**: Tailwind CSS + DaisyUI
- **HTTP Client**: Axios
- **Notifications**: React Hot Toast

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/suhaibk9/GoodReads_FE.git

# Navigate to project directory
cd GoodReads_FE

# Install dependencies
npm install

# Create .env file with your backend URL
echo "VITE_BASE_URL=your_backend_url" > .env

# Start development server
npm run dev
```

## Project Structure

```
src/
├── Components/     # Reusable UI components
├── Pages/          # Page components
├── Redux/          # State management
├── Routes/         # App routing
├── Layouts/        # Layout components
├── Helpers/        # Utility functions
└── configs/        # Configuration files
```

## API Endpoints Used

- `POST /signup` - User registration
- `POST /signin` - User login
- `GET /books` - Fetch all books
- `GET /books/:id` - Fetch single book
- `GET /bookshelves` - Fetch user shelves
- `POST /bookshelves` - Create a shelf
- `PATCH /bookshelves/:shelf/add/:bookId` - Add book to shelf
- `DELETE /bookshelves/:shelfId/remove/:bookId` - Remove book from shelf
