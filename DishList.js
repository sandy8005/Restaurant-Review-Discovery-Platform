import React, { useState } from "react";
import { API_BASE_URL } from "../config";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import "./DishList.css";


const fetchDishes = async ({ queryKey }) => {
  const [_, page, search, sortOption] = queryKey;
  
  const params = {
    page,
    limit: 4,
    search,
    sort: sortOption,
  };

  const response = await axios.get(`${API_BASE_URL}/dishes`, { params });
  return response.data;
};

function DishList({ isAdminPage }) {
  const [search, setSearch] = useState("");
  // Keep only rating-high as the default and only sort option
  const sortOption = "rating-high"; 
  const [page, setPage] = useState(1);
  
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  // Use useQuery to fetch dishes
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["dishes", page, search, sortOption],
    queryFn: fetchDishes,
    keepPreviousData: true, 
  });

  // Data from the query
  const dishes = data?.dishes || [];
  const totalPages = data?.totalPages || 1;

  // Function to handle search change and reset page to 1
  const handleSearchChange = (newSearch) => {
    setPage(1);
    setSearch(newSearch);
  };

  // Mutation function for deleting a dish
  const deleteDishMutation = async (dish_id) => {
    const token = localStorage.getItem("token");
    const response = await axios.delete(`${API_BASE_URL}/dishes/${dish_id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  };

  const deleteMutation = useMutation({
    mutationFn: deleteDishMutation,
    onSuccess: () => {
      alert("Dish deleted successfully!");
      queryClient.invalidateQueries({ queryKey: ["dishes"] });
    },
    onError: (error) => {
      const errorMessage = error.response?.data?.error || error.message || "Failed to delete dish";
      alert("Error deleting dish: " + errorMessage);
    },
  });

  const handleDeleteDish = (dish_id) => {
    if (window.confirm("Are you sure you want to delete this dish?")) {
      deleteMutation.mutate(dish_id);
    }
  };

  if (isLoading) return <h2>Loading Dishes...</h2>;
  if (isError) {
    console.error("Error loading dishes:", error);
    return <h2>Error loading dishes. Please check the server connection.</h2>;
  }

  return (
    <div>
      <h2>Dishes</h2>

      {/* Search Only - No Sort Dropdown */}
      <div className="filter-bar">
        <input
          type="text"
          placeholder="Search dishes..."
          className="search-box"
          value={search}
          onChange={(e) => handleSearchChange(e.target.value)}
        />
      </div>

      {/* Dish Cards */}
      <div className="dish-grid">
        {dishes.length === 0 ? (
          <p>No dishes found.</p>
        ) : (
          dishes.map((dish) => (
            <div className="dish-card" key={dish.dish_id}>
              <img
                src={dish.image_url || "https://via.placeholder.com/300"}
                className="dish-img"
                alt={dish.name}
              />

              <h3>{dish.name}</h3>
              <p>{dish.description}</p>

              <p>
                ⭐{" "}
                <strong>
                  {dish.avg_rating === null
                    ? "No ratings yet"
                    : dish.avg_rating}
                </strong>
              </p>

              <div className="card-buttons">
                <button
                  className="btn btn-info"
                  onClick={() => navigate(`/dish/${dish.dish_id}`)}
                >
                  View Details
                </button>

                {(isAdminPage || localStorage.getItem("token")) && (
                  <>
                    <button
                      className="btn btn-primary"
                      onClick={() => navigate(`/edit-dish/${dish.dish_id}`)}
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-danger"
                      onClick={() => handleDeleteDish(dish.dish_id)}
                      disabled={deleteMutation.isLoading}
                    >
                      {deleteMutation.isLoading ? "Deleting..." : "Delete"}
                    </button>
                  </>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Pagination */}
      <div className="pagination">
        <button disabled={page <= 1} onClick={() => setPage(page - 1)}>
          ◀ Prev
        </button>

        <span>
          Page {page} of {totalPages}
        </span>

        <button
          disabled={page >= totalPages}
          onClick={() => setPage(page + 1)}
        >
          Next ▶
        </button>
      </div>
    </div>
  );
}

export default DishList;