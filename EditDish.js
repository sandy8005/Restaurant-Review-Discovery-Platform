import React, { useState } from "react";
import { API_BASE_URL } from "../config";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import "./AddDishForm.css";


const fetchDishById = async (dish_id) => {
  const response = await axios.get(`${API_BASE_URL}/dishes/${dish_id}`);
  return response.data;
};


const updateDishMutation = async ({ dish_id, dishData }) => {
  const token = localStorage.getItem("token");
  const response = await axios.put(`${API_BASE_URL}/dishes/${dish_id}`, dishData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

const EditDish = () => {
  const { dish_id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  
  const { data: initialDish, isLoading, isError } = useQuery({
    queryKey: ["dish", dish_id],
    queryFn: () => fetchDishById(dish_id),
    staleTime: Infinity, 
  });

  const [form, setForm] = useState({
    name: "",
    description: "",
    image_url: ""
  });

  
  React.useEffect(() => {
    if (initialDish) {
      setForm(initialDish);
    }
  }, [initialDish]);

  
  const mutation = useMutation({
    mutationFn: updateDishMutation,
    onSuccess: () => {
      alert("Dish updated!");
      
      queryClient.invalidateQueries({ queryKey: ["dishes"] });
      queryClient.invalidateQueries({ queryKey: ["dish", dish_id] });
      navigate("/admin");
    },
    onError: (error) => {
      alert("Failed to update dish: " + error.message);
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

    mutation.mutate({ dish_id, dishData: form });
  };

  if (isLoading) return <div className="form-container"><h2>Loading Dish...</h2></div>;
  if (isError) return <div className="form-container"><h2>Error loading dish details.</h2></div>;

  return (
    <div className="form-container">
      <h2>Edit Dish</h2>

      <form onSubmit={handleSubmit} className="dish-form">
        <label>Dish Name</label>
        <input name="name" value={form.name} onChange={handleChange} required />

        <label>Description</label>
        <textarea name="description" value={form.description} onChange={handleChange} required />

        <label>Image URL</label>
        <input name="image_url" value={form.image_url} onChange={handleChange} />

        <button type="submit" className="btn-primary" disabled={mutation.isLoading}>
          {mutation.isLoading ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </div>
  );
};

export default EditDish;
