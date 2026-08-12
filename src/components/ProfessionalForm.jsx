import { useState, useEffect } from "react";


function ProfessionalForm({
  editingProfessional,
  onSave,
  onCancel,
}) {
  const [form, setForm] = useState({
    name: "",
    title: "",
    email: "",
    description: "",
  });

  const [errors, setErrors] = useState({});


  // Fill form when editing
  useEffect(() => {
    if (editingProfessional) {
      setForm({
        name: editingProfessional.name,
        title: editingProfessional.title,
        email: editingProfessional.email,
        description: editingProfessional.description,
      });

      setErrors({});
    } else {
      setForm({
        name: "",
        title: "",
        email: "",
        description: "",
      });

      setErrors({});
    }
  }, [editingProfessional]);


  console.log(form);


  function handleSubmit(event) {
    event.preventDefault();

    const newErrors = {};

    // Name required
    if (!form.name.trim()) {
      newErrors.name = "Name is required";
    }

    // Title at least 3 characters
    if (form.title.trim().length < 3) {
      newErrors.title = "Title must be at least 3 characters";
    }

    // Valid email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(form.email)) {
      newErrors.email = "Please enter a valid email";
    }

    // Description at least 20 characters
    if (form.description.trim().length < 20) {
      newErrors.description =
        "Description must be at least 20 characters";
    }

    setErrors(newErrors);

    // Stop if validation fails
    if (Object.keys(newErrors).length > 0) {
      return;
    }

    onSave(form);
  }


  return (
    <form
      className="professional-form"
      noValidate
      onSubmit={handleSubmit}
    >
      <h2 className="form-title">
        {editingProfessional
          ? "Edit professional"
          : "Add a professional"}
      </h2>


      <div className="form-row">
        <label className="form-label" htmlFor="name">
          Name
        </label>

        <input
          id="name"
          name="name"
          className="form-input"
          value={form.name}
          onChange={(event) => {
            const text = event.target.value;
            const newForm = {
              ...form,
              name: text,
            };
            setForm(newForm);
          }}
        />

        {errors.name && (
          <span className="form-error">
            {errors.name}
          </span>
        )}
      </div>


      <div className="form-row">
        <label className="form-label" htmlFor="title">
          Title
        </label>

        <input
          id="title"
          name="title"
          className="form-input"
          value={form.title}
          onChange={(event) => {
            const text = event.target.value;
            const newForm = {
              ...form,
              title: text,
            };
            setForm(newForm);
          }}
        />

        {errors.title && (
          <span className="form-error">
            {errors.title}
          </span>
        )}
      </div>


      <div className="form-row">
        <label className="form-label" htmlFor="email">
          Email
        </label>

        <input
          id="email"
          name="email"
          type="email"
          className="form-input"
          value={form.email}
          onChange={(event) => {
            const text = event.target.value;
            const newForm = {
              ...form,
              email: text,
            };
            setForm(newForm);
          }}
        />

        {errors.email && (
          <span className="form-error">
            {errors.email}
          </span>
        )}
      </div>


      <div className="form-row">
        <label className="form-label" htmlFor="description">
          Description
        </label>

        <textarea
          onChange={(event) => {
            const text = event.target.value;
            const newForm = {
              ...form,
              description: text,
            };
            setForm(newForm);
          }}
          id="description"
          name="description"
          className="form-input form-textarea"
          rows={4}
          value={form.description}
        />

        {errors.description && (
          <span className="form-error">
            {errors.description}
          </span>
        )}
      </div>


      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {editingProfessional
            ? "Save Changes"
            : "Add Professional"}
        </button>

        {editingProfessional && (
          <button
            type="button"
            className="btn"
            onClick={onCancel}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}


export default ProfessionalForm;