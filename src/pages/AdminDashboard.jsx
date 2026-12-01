import React, { useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const AdminDashboard = () => {
  const [plantName, setPlantName] = useState("");
  const [scientificName, setScientificName] = useState("");
  const [habitat, setHabitat] = useState("");
  const [imageFile, setImageFile] = useState(null);

  const handleAddPlant = (e) => {
    e.preventDefault();

    const plantData = {
      plantName,
      scientificName,
      habitat,
      image: imageFile?.name || "",
    };

    const existingPlants = JSON.parse(localStorage.getItem("herbalPlants")) || [];
    existingPlants.push(plantData);
    localStorage.setItem("herbalPlants", JSON.stringify(existingPlants));

    toast.success("🌿 Plant added successfully!");

    setPlantName("");
    setScientificName("");
    setHabitat("");
    setImageFile(null);
  };

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#f0f2f5',
      padding: '40px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    }}>
      <h1 style={{
        marginBottom: '30px',
        fontSize: '32px',
        fontWeight: 'bold',
        color: '#333',
        borderBottom: '3px solid #007bff',
        paddingBottom: '5px'
      }}>
        Admin Dashboard
      </h1>

      <form
        onSubmit={handleAddPlant}
        style={{
          padding: '30px',
          borderRadius: '16px',
          boxShadow: '0 6px 20px rgba(0,0,0,0.1)',
          background: '#ffffff',
          width: '100%',
          maxWidth: '400px',
          display: 'flex',
          flexDirection: 'column',
          gap: '18px'
        }}
      >
        <h2 style={{ textAlign: 'center', color: '#007bff' }}>Add Herbal Plant</h2>

        <input
          required
          type="text"
          placeholder="🌱 Plant Name"
          value={plantName}
          onChange={(e) => setPlantName(e.target.value)}
          style={inputStyle}
        />

        <input
          required
          type="text"
          placeholder="🔬 Scientific Name"
          value={scientificName}
          onChange={(e) => setScientificName(e.target.value)}
          style={inputStyle}
        />

        <input
          required
          type="text"
          placeholder="🌍 Habitat"
          value={habitat}
          onChange={(e) => setHabitat(e.target.value)}
          style={inputStyle}
        />

        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImageFile(e.target.files[0])}
          style={{
            padding: '10px',
            borderRadius: '8px',
            border: '1px solid #ccc',
            fontSize: '14px'
          }}
        />

        <button
          type="submit"
          style={{
            backgroundColor: '#007bff',
            color: 'white',
            padding: '12px',
            border: 'none',
            borderRadius: '8px',
            fontWeight: 'bold',
            cursor: 'pointer',
            transition: '0.3s'
          }}
        >
          ➕ Add Plant
        </button>
      </form>

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

const inputStyle = {
  padding: '12px',
  borderRadius: '8px',
  border: '1px solid #ccc',
  fontSize: '15px',
  outlineColor: '#007bff'
};

export default AdminDashboard;
