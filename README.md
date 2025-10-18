# ⚛️ Supabase-React CRUD Application

This is a modern, single-page application built using **React (with Vite)** and powered by **Supabase** as the backend database. It demonstrates full **C.R.U.D. (Create, Read, Update, Delete)** functionality in a sleek, dark-themed interface using inline **SVG icons** for a clean user experience.

---

## ✨ Features

| Feature | Description |
| :--- | :--- |
| **Full CRUD** | Implements **Create, Read, Update, and Delete** operations against a `users` table. |
| **Unified Form Logic** | The single input form intelligently handles both **creating** new users and **updating** existing ones based on the state (`user.id` presence). |
| **Real-time UX** | The user table automatically re-fetches and updates immediately after any successful Create or Delete operation. |
| **Client-Side Validation** | Prevents submission of invalid data (empty names, non-positive age) using a simple `alert()` message. |
| **Modern Styling** | High-contrast dark theme with SVG icons (Edit/Delete) for a clean, professional look. |
| **Secure Configuration** | Uses **Vite's environment variables** (`.env` file with `VITE_` prefix) to keep API keys private. |

---

## 📚 What I Learned and Studied

This project was a comprehensive learning exercise focused on integrating modern React hooks with a serverless backend.

### Key Learning Points

* **State Management for CRUD:** Mastering the use of the `user` state object to track current form inputs *and* to hold the `id` of the record currently being edited.
* **Asynchronous Data Flow:** Properly using `async/await` within component functions (`fetchUsers`, `handleSubmit`, `deleteRecord`) and ensuring **data synchronization** by calling `fetchUsers()` after every write operation.
* **Supabase Query Syntax:** Gained proficiency with the Supabase JavaScript library methods: `.select()`, `.insert()`, `.delete().eq()`, and `.update().eq()`.
* **Functional Event Handlers:** Passing specific parameters (like `record.id`) directly to action buttons using arrow functions (`onClick={() => deleteRecord(record.id)}`).
* **UI/UX Implementation:** Successfully integrated inline SVG components within JSX and wrote custom CSS to style them as responsive, clean action buttons.

---

## 🚀 Getting Started

Follow these steps to set up and run the application locally.

### Prerequisites

* Node.js & npm (or yarn/pnpm)
* A Supabase account and project.

### 1. Project Setup

1.  Clone the repository:
    ```bash
    git clone [YOUR_REPOSITORY_URL]
    cd crud
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```

### 2. Supabase Configuration

1.  **Create Table:** In your Supabase SQL Editor, run the command to create the necessary `users` table:
    ```sql
    create table users (
      id serial primary key,
      name text,
      age int
    );
    ```
2.  **Retrieve Keys:** Get your **Project URL** and **Anon Key** from your Supabase dashboard (**Project Settings > API**).

### 3. Environment Variables

In the **root directory** of your project, create a file named `.env` and paste your keys using the `VITE_` prefix:

```text
VITE_SUPABASE_URL=https://[YOUR_PROJECT_REFERENCE].supabase.co
VITE_SUPABASE_ANON_KEY=[YOUR_ANON_KEY_HERE]