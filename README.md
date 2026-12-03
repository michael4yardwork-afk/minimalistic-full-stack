This project is a hyper-minimalistic full-stack web application designed to be used for learning purposes, or having a pre-made base for developers

React + Typescript frontend using Vite

Eslint linter used: When setting up Vite a developer can choose to use a linter, which helps find and mark bugs 

Vite DevTools not used to maintain simplicity: Vite DevTools is an optional development tool used for inspecting and debugging an application. Developer can choose to turn it on or off during Vite setup

 What Vite does:
 1. Starts a development server: When you run npm run dev in powershell terminal, Vite starts a local development server on a port such as http://localhost:5173. Your browser connects to this server to access your application
 2. Processes your code: Turns TypeScript and JSX (from React) into browser-compatible JavaScript
 3. Hot Module Replacement: If changes were made in code, then Vite allows web app to update immediately without requiring you to manually refresh page in most cases, known as Hot Module Replacement

 After Vite was set up, it made an entire folder and everything in it called frontend.

TypeScript vs. TSX
1. .ts files

These contain regular TypeScript code:
function addNumbers(a: number, b: number): number {
    return a + b;
}

const result = addNumbers(5, 10);


2. .tsx files

These allow you to combine TypeScript with HTML-like syntax called JSX:
function App() {
    const name: string = "John";

    return (
        <div>
            <h1>Hello, {name}!</h1>
            <p>Welcome to my application.</p>
        </div>
    );
}