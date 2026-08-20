import React, { useState, useEffect } from "react";

import Header from "./Header";
import ToyForm from "./ToyForm";
import ToyContainer from "./ToyContainer";

function App() {
  // Controls whether the ToyForm is visible
  const [showForm, setShowForm] = useState(false);

  // Stores all toys fetched from the backend
  const [toys, setToys] = useState([]);

  // Toggle the form on and off
  function handleClick() {
    setShowForm((currentShowForm) => !currentShowForm);
  }

  // GET: Fetch all toys when the app first loads
  useEffect(() => {
    fetch("http://localhost:3001/toys")
      .then((response) => response.json())
      .then((data) => {
        console.log("Fetched toys:", data);
        setToys(data);
      })
      .catch((error) => console.error("Error fetching toys:", error));
  }, []);

  // POST: Add a new toy
  function handleAddToy(newToy) {
    console.log("Sending new toy to server:", newToy);

    fetch("http://localhost:3001/toys", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newToy),
    })
      .then((response) => response.json())
      .then((createdToy) => {
        console.log("New toy created:", createdToy);

        setToys((currentToys) => [
          ...currentToys,
          createdToy,
        ]);

        // Optional: hide the form after successfully adding a toy
        setShowForm(false);
      })
      .catch((error) => console.error("Error adding toy:", error));
  }

  // DELETE: Remove a toy
  function handleDeleteToy(id) {
    console.log("Deleting toy with ID:", id);

    fetch(`http://localhost:3001/toys/${id}`, {
      method: "DELETE",
    })
      .then(() => {
        setToys((currentToys) =>
          currentToys.filter((toy) => toy.id !== id)
        );
      })
      .catch((error) => console.error("Error deleting toy:", error));
  }

  // PATCH: Increase the number of likes
  function handleLikeToy(id) {
    console.log("Like button clicked for toy ID:", id);

    // Find the toy that was clicked
    const toy = toys.find((toy) => toy.id === id);

    if (!toy) {
      console.error("Toy not found:", id);
      return;
    }

    // Calculate the new number of likes
    const updatedLikes = toy.likes + 1;

    console.log(
      `Updating ${toy.name} likes from ${toy.likes} to ${updatedLikes}`
    );

    fetch(`http://localhost:3001/toys/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        likes: updatedLikes,
      }),
    })
      .then((response) => response.json())
      .then((updatedToy) => {
        console.log("Updated toy received from server:", updatedToy);

        // Replace the old toy with the updated toy
        setToys((currentToys) =>
          currentToys.map((toy) =>
            toy.id === updatedToy.id ? updatedToy : toy
          )
        );
      })
      .catch((error) => console.error("Error liking toy:", error));
  }

  return (
    <>
      <Header />

      <div className="buttonContainer">
        <button onClick={handleClick}>
          Add a Toy
        </button>
      </div>

      {/* Render the form ONLY once */}
      {showForm ? (
        <ToyForm onAddToy={handleAddToy} />
      ) : null}

      <ToyContainer
        toys={toys}
        onDeleteToy={handleDeleteToy}
        onLikeToy={handleLikeToy}
      />
    </>
  );
}

export default App;