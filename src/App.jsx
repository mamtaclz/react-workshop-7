import { useState } from "react";
import "./App.css";
import ProfessionalCard from "./components/ProfessionalCard";
import ProfessionalForm from "./components/ProfessionalForm";


const SEED_PROFESSIONALS = [
  {
    id: "p1",
    name: "John Doe",
    title: "Software Engineer",
    email: "john.doe@example.com",
    description:
      "John is a highly skilled software engineer with over 10 years of experience in developing web applications. He specializes in React and Node.js and has a passion for creating user-friendly interfaces.",
  },
  {
    id: "p2",
    name: "Ram",
    title: "Doctor",
    email: "ram@example.com",
    description:
      "Ram is a dedicated doctor with over 15 years of experience in providing quality healthcare. He specializes in internal medicine and is known for his compassionate approach to patient care.",
  },
  {
    id: "p3",
    name: "Jane Smith",
    title: "Graphic Designer",
    email: "jane.smith@example.com",
    description:
      "Jane is a creative graphic designer with a keen eye for detail. She has worked on numerous branding projects and is skilled in Adobe Creative Suite, including Photoshop and Illustrator.",
  },
];


function App() {
  // State for professionals
  const [professionals, setProfessionals] = useState(SEED_PROFESSIONALS);

  // State for editing professional
  const [editingProfessional, setEditingProfessional] = useState(null);

  // State for search input
  const [query, setQuery] = useState("");


  // Add or update professional
  function handleSave(formData) {
    if (editingProfessional) {
      setProfessionals((prev) =>
        prev.map((professional) =>
          professional.id === editingProfessional.id
            ? {
              ...professional,
              ...formData,
            }
            : professional
        )
      );
    } else {
      const newProfessional = {
        id: Date.now().toString(),
        ...formData,
      };

      setProfessionals((prev) => [...prev, newProfessional]);
    }

    setEditingProfessional(null);
  }


  // Edit professional
  function handleEdit(professional) {
    setEditingProfessional(professional);
  }


  // Cancel editing
  function handleCancel() {
    setEditingProfessional(null);
  }


  // Delete professional
  function handleDelete(id) {
    const professional = professionals.find(
      (professional) => professional.id === id
    );

    const confirmed = window.confirm(
      `Delete ${professional.name}?`
    );

    if (!confirmed) {
      return;
    }

    setProfessionals((prev) =>
      prev.filter((professional) => professional.id !== id)
    );

    // Reset form if the deleted professional was being edited
    if (editingProfessional?.id === id) {
      setEditingProfessional(null);
    }
  }


  // Filter professionals based on search
  const visibleProfessionals = professionals.filter((professional) =>
    professional.name.toLowerCase().includes(query.toLowerCase())
  );


  return (
    <div className="main-page">
      <h1 className="page-title">Search Professionals</h1>


      <div className="page-body">


        <input
          className="search-input"
          type="search"
          placeholder="Search by name..."
          aria-label="Search professionals by name"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />


        <ProfessionalForm
          editingProfessional={editingProfessional}
          onSave={handleSave}
          onCancel={handleCancel}
        />


        <div className="professional-cards-container">
          {visibleProfessionals.map((professional) => (
            <ProfessionalCard
              key={professional.id}
              professional={professional}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          ))}
        </div>
      </div>
    </div>
  );
}


export default App;