# TaskMaster Pro

TaskMaster Pro is a professional employee task assignment and management application designed for managers and teams. It provides a clean, intuitive interface to track tasks, manage employees, and monitor progress. The app leverages AI to assist with task breakdown and planning.

## Tech Stack

- **Frontend:** [Next.js](https://nextjs.org/) (with App Router), [React](https://react.dev/), [TypeScript](https://www.typescriptlang.org/)
- **UI:** [ShadCN/UI](https://ui.shadcn.com/), [Tailwind CSS](https://tailwindcss.com/)
- **Backend & Database:** [Firebase](https://firebase.google.com/) (Firestore, Authentication)
- **AI:** [Genkit](https://firebase.google.com/docs/genkit)

## Getting Started

Follow these instructions to get a local copy up and running.

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- npm or yarn

### Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/hari1vkp/studio
    cd studio

    ```

2.  **Install dependencies:**
    This project uses npm for package management.
    ```bash
    npm install
    ```

3.  **Firebase Setup:**
    The application is pre-configured to work with a Firebase project. The configuration is located in `src/firebase/config.ts`. The necessary Firebase services (Authentication and Firestore) will be provisioned automatically when running in a compatible environment like Firebase Studio.

### Running the Application

To run the development server:

```bash
npm run dev
```

The application will be available at [http://localhost:9002](http://localhost:9002).

## Project Structure

-   `src/app/`: Contains all the pages and layouts, following the Next.js App Router structure.
    -   `src/app/(app)/`: Grouped routes for the main application layout (dashboard, tasks, etc.).
-   `src/components/`: Contains all React components.
    -   `src/components/app/`: Application-specific components (e.g., `TaskCard`, `Header`).
    -   `src/components/ui/`: Reusable UI components from ShadCN.
-   `src/firebase/`: Houses all Firebase-related logic.
    -   `config.ts`: Firebase project configuration.
    -   `provider.tsx`: React context provider for Firebase services.
    -   `firestore/`: Custom hooks (`useCollection`, `useDoc`) for interacting with Firestore.
-   `src/ai/`: Contains Genkit AI flows.
    -   `flows/`: Defines the logic for AI-powered features like suggesting subtasks.
-   `src/lib/`: Shared utilities, types, and constants.
-   `firestore.rules`: Defines the security rules for the Firestore database.

## Available Scripts

-   `npm run dev`: Starts the Next.js development server with Turbopack.
-   `npm run build`: Builds the application for production.
-   `npm run start`: Starts a production server.
-   `npm run lint`: Runs ESLint to check for code quality issues.
-   `npm run typecheck`: Runs the TypeScript compiler to check for type errors.
