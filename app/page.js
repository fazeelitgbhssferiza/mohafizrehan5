// app/page.js
import React from "react";
import Index from "./index.js";
export default function Home() {
  return (
    <main className="p-6">
      <h1 className="text-3xl font-bold">Welcome to the App 🚀</h1>
      <p>This is Backend page.</p>
      <Index/>
    </main>
  );
}
