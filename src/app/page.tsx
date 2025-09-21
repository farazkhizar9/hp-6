"use client";
import React from "react";

const books = [
  { id: 1, name: "Physics Lab Manual", price: "$45", img: "/bb.jpeg" },
  { id: 2, name: "Chemistry Lab Manual", price: "$35", img: "/cc.jpeg" },
  { id: 3, name: "Biology Lab Manual", price: "$20", img: "/hh.jpeg" },
];

const HomePage = () => {
  return (
    <main className="min-h-screen bg-pink-200 px-6 py-10">
      <h1 className="text-4xl font-bold text-center text-red-700 mb-8">
        Welcome to Lab Book Store
      </h1>

      {/* Book Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {books.map((book) => (
          <div
            key={book.id}
            className="bg-white rounded-xl shadow-md p-4 text-center"
          >
            <img
              src={book.img}
              alt={book.name}
              className="w-40 h-40 mx-auto mb-4 rounded"
            />
            <h2 className="text-lg font-semibold">{book.name}</h2>
            <p className="text-gray-600">{book.price}</p>
            <button className="mt-3 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700">
              Buy Now
            </button>
          </div>
        ))}
      </div>
    </main>
  );
};

export default HomePage;
