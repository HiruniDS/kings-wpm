import React, { useEffect, useState } from "react";
import axios from "axios";
import "../assets/css/FloralsAdmin.css";

function AFloralDecorByType({ type }) {
  const [items, setItems] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({
    name: "",
    price: "",
    size: "",
    imageFile: null,
    previewImage: "",
  });

  useEffect(() => {
    fetchItems();
  }, [type]);

  const fetchItems = () => {
    axios
      .get(`http://localhost:8070/api/floralDecor/type/${type}`)
      .then((res) => setItems(res.data))
      .catch((err) => console.error("Error fetching decor by type", err));
  };

  const startEditing = (item) => {
    setEditId(item._id);
    setEditData({
      name: item.name,
      price: item.price,
      size: item.size,
      imageFile: null,             // no new image yet
      previewImage: item.images && item.images.length > 0 ? `http://localhost:8070${item.images[0]}` : "",
    });
  };

  const cancelEditing = () => {
    setEditId(null);
    setEditData({
      name: "",
      price: "",
      size: "",
      imageFile: null,
      previewImage: "",
    });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setEditData((prev) => ({
        ...prev,
        imageFile: file,
        previewImage: URL.createObjectURL(file), // preview new image
      }));
    }
  };

  const saveEdit = async () => {
    try {
      const formData = new FormData();
      formData.append("name", editData.name);
      formData.append("price", editData.price);
      formData.append("size", editData.size);

      if (editData.imageFile) {
        formData.append("image", editData.imageFile); // new image file
      }

      // Send PUT request to update, backend expects multipart/form-data
      await axios.put(`http://localhost:8070/api/floralDecor/${editId}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Item updated successfully");
      cancelEditing();
      fetchItems();
    } catch (err) {
      console.error("Update failed:", err);
      alert("Failed to update item.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this item?")) return;

    try {
      await axios.delete(`http://localhost:8070/api/floralDecor/${id}`);
      alert("Item deleted");
      fetchItems();
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Failed to delete item.");
    }
  };

  return (
    
    <div className="main-floral-type-container">
      {items.map((item) => (
        <div key={item._id} >
          {editId === item._id ? (
            <><div className="floral-type-container">
              {/* Image Preview */}
              {editData.previewImage && (
                <img
                  src={editData.previewImage}
                  alt="Preview"                />
              )}

              {/* Image Upload */}
              <div>
                <label>
                  Change Image:{" "}
                  <input type="file" accept="image/*" onChange={handleImageChange} />
                </label>
              </div>

              {/* Editable fields */}
              <input
                type="text"
                name="name"
                value={editData.name}
                onChange={handleEditChange}
                placeholder="Name"
              />
              <input
                type="number"
                name="price"
                value={editData.price}
                onChange={handleEditChange}
                placeholder="Price"
              />
              <input
                type="text"
                name="size"
                value={editData.size}
                onChange={handleEditChange}
                placeholder="Size"
              />

              {/* Save and Cancel buttons */}
              <div style={{ marginTop: "10px" }}>
                <button onClick={saveEdit} className="btn btn-success" style={{ marginRight: "10px" }}>
                  Save
                </button>
                <button onClick={cancelEditing} className="btn btn-secondary">
                  Cancel
                </button>
              </div>
            </div></>
          ) : (
            <>
            <div className="floral-type-container" >
              {/* Display item */}
              {item.images && item.images.length > 0 && (
                <img
                  src={`http://localhost:8070${item.images[0]}`}
                  alt={item.name}
                />
              )}
              <p><strong>{item.name}</strong> - Rs.{item.price}</p>
              <p>Type: {item.type}</p>
              <p>Size: {item.size}</p>

              {/* Edit and Delete buttons */}
                <button onClick={() => startEditing(item)} className="btn btn-primary">
                  ✏ Edit
                </button>
                <button onClick={() => handleDelete(item._id)} className="btn btn-danger">
                  🗑 Delete
                </button>
            </div></>
          )}
        </div>
      ))}
    </div>
  );
}

export default AFloralDecorByType;
