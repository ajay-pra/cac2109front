# YouTube Manager React App

A React-based application to manage your YouTube videos, comments, and notes. This app integrates with the YouTube API and provides features such as viewing your videos, editing video titles and descriptions, managing comments and replies, and maintaining private notes per video.

---

## Features

* **YouTube Authentication**

  * Login via Google/YouTube OAuth
  * Persistent login with local storage
  * Logout support to clear backend tokens and frontend state
  * **Protected Routes**: Routes that require authentication are protected. If a user tries to access a protected route without logging in, they will be redirected to the login page.

* **Video Management**

  * View all uploaded videos in a responsive card layout
  * Edit video title and description
  * View video statistics (likes, dislikes)

* **Comment Management**

  * View top-level comments for each video
  * Post new comments
  * Reply to existing comments
  * Delete comments and replies

* **Notes Management**

  * Add personal notes for each video
  * View and delete notes

* **Event Logging**

  * Logs actions like comment posting, replies, updates, and notes

* **Responsive UI**

  * Built with Bootstrap
  * Interactive card-based layout
  * Collapsible sections for comments and notes

---

## Folder Structure

```
src/
│
├── App.js                # Main application component with authentication logic
├── Dashboard.js          # Displays list of videos
├── VideoCard.js          # Individual video card with actions
├── EditForm.js           # Edit video title/description
├── CommentSection.js     # Comments and replies UI
├── NotesSection.js       # Notes UI
├── eventLogger.js        # Utility for logging events
└── index.js              # Entry point
```

---

## Getting Started

### Prerequisites

* Node.js >= 18.x
* npm >= 8.x
* A backend server running at `http://localhost:5000` handling:

  * YouTube OAuth
  * `/my-videos` API
  * `/update-video` API
  * `/comments/:videoId` API
  * `/comment` API
  * `/reply-comment` API
  * `/delete-comment` API
  * `/notes` and `/notes/delete` API
  * `/log-event` API
  * `/logout` API

---

### Installation

1. Clone the repository:

```bash
git clone https://github.com/your-username/youtube-manager.git
cd youtube-manager
```

2. Install dependencies:

```bash
npm install
```

3. Run the app:

```bash
npm start
```

4. Open in your browser:

```
http://localhost:3000
```

---

### Environment Variables

This React app expects the backend to run on `http://localhost:5000`. You do not need additional env variables for frontend unless you change backend URL.

---

### Usage

1. **Login**
   * Click **Login with YouTube** to authenticate

2. **View Videos**
   * Browse all videos in the dashboard

3. **Edit Video**
   * Click **Edit** to update title or description

4. **Comments**
   * Click **Comments** to view, post, reply, or delete comments

5. **Notes**
   * Click **Notes** to add or delete personal notes

6. **Logout**
   * Click **Logout** to clear authentication

7. **Protected Routes**
   * Attempting to access any route that requires authentication without logging in will redirect the user to the login page.

---

### Libraries Used

* [React](https://reactjs.org/)
* [Bootstrap](https://getbootstrap.com/)
* [SweetAlert2](https://sweetalert2.github.io/)
* [React Icons](https://react-icons.github.io/react-icons/)


### Future Improvements

* Pagination for videos and comments
* Search/filter videos
* Edit and manage replies
* Dark mode support
* Mobile-friendly improvements
