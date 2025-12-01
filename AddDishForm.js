import React, { useState } from "react";
import { API_BASE_URL } from "../config";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import "./AddDishForm.css";


const addDishMutation = async (newDish) => {
  const token = localStorage.getItem("token");
  const response = await axios.post(`${API_BASE_URL}/dishes`, newDish, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

const AddDishForm = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [form, setForm] = useState({
    name: "",
    description: "",
    image_url: ""
  });

  
  const mutation = useMutation({
    mutationFn: addDishMutation,
    onSuccess: () => {
      alert("Dish added successfully!");
      
      queryClient.invalidateQueries({ queryKey: ["dishes"] });
      navigate("/");
    },
    onError: (error) => {
      console.error(error);
      alert("Failed to add dish: " + error.message);
    },
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.description) {
      alert("Dish Name and Description are required.");
      return;
    }

    mutation.mutate(form);
  };

  return (
    <div className="form-container">
      <h2>Add New Dish</h2>

      <form onSubmit={handleSubmit} className="dish-form">
        <label>Dish Name</label>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <label>Description</label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          required
        />

        <label>Image URL</label>
        <input
          name="image_url"
          value={form.image_url}
          onChange={handleChange}
        />

        <button type="submit" className="btn-primary" disabled={mutation.isLoading}>
          {mutation.isLoading ? "Adding..." : "Add Dish"}
        </button>
      </form>
    </div>
  );
};

export default AddDishForm;
