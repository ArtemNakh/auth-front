# Auth Front (`auth-front`)

Client-side authentication application built with **Next.js**, featuring **Login** and **Registration** pages, schema-based form validation via **Formik + Yup**, interactive client/API error handling (toggleable via the asterisk `*` button), and responsive glassmorphism styling using **CSS Modules**.

## Key Features

- **Login Page (`/login`):** User authentication form (`login`, `password`) with client-side validation and navigation to the registration page.
- **Registration Page (`/registration`):** Account creation form (`username`, `login`, `password`), integration with the API request service (`PostService` → `Auth/v1/registration`), and navigation to the login page.
- **Data Validation:** Required field checks and minimum character length rules implemented with **Yup** schemas integrated into **Formik**.
- **Interactive Error Display:** Displays validation or server response errors with the ability to toggle visibility using the asterisk (`*`) button or dismiss via the close (`×`) button.
- **Responsive UI (Glassmorphism):** Translucent cards with `backdrop-filter: blur(...)`, radial gradient background, layout stability using `dvh` and `box-sizing: border-box`, and media queries tailored for HD screens (`min-width: 1280px`).

## Tech Stack

- **Framework:** Next.js (App Router, `"use client"` components)
- **Language:** TypeScript
- **Form State & Validation:** Formik, Yup
- **Styling:** CSS Modules (`.module.css`), Flexbox, Glassmorphism (`backdrop-filter`, `rgba`), Responsive Media Queries

## Project Structure

    src/
    ├── app/
    │   ├── login/
    │   │   ├── page.tsx                # Login page (LoginPage)
    │   │   └── login.module.css        # Login page styles and HD adaptation
    │   ├── registration/
    │   │   ├── page.tsx                # Registration page (RegistrationPage)
    │   │   └── registration.module.css # Registration page styles and HD adaptation
    │   └── globals.css                 # Global styles (margin reset, box-sizing, background)
    └── PostService.ts                  # Service for sending POST requests to the API

## Environment Variables

Create a `.env.local` file in the root directory and specify the base URL of your backend API:

    NEXT_PUBLIC_API_URL=http://localhost:5000

## Getting Started

1. Clone the repository and navigate to the project directory:

    git clone https://github.com/ArtemNakh/auth-front.git
    cd auth-front

2. Install dependencies:

    npm install

3. Run the development server:

    npm run dev

4. Open in your browser:
- Login page: `http://localhost:3000/login`
- Registration page: `http://localhost:3000/registration`
