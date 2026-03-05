import { useState } from "react";

export default function App() {
  const [page, setPage] = useState("home");

  return (
    <div className="p-6">
      <div className="flex space-x-4 mb-6">
        <button className="buy-btn" onClick={() => setPage("home")}>Главная</button>
        <button className="buy-btn" onClick={() => setPage("profile")}>Профиль</button>
      </div>
      {page === "home" && <h1 className="text-3xl">Главная страница</h1>}
      {page === "profile" && <h1 className="text-3xl">Профиль</h1>}
    </div>
  );
}
