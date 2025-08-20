import React, { useState, useEffect } from "react";
import { toast } from 'react-toastify';

const Useinfor = ({ onSubmitNew, onEdit, editingUser, cancelEdit }) => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");

  useEffect(() => {
    if (editingUser) {
      setName(editingUser.name);
      setAge(editingUser.age);
    } else {
      setName("");
      setAge("");
    }
  }, [editingUser]);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!name || !age) {
      toast.error("Vui lòng nhập đầy đủ!");
      return;
    }

    const userData = { name, age };

    if (editingUser) {
      onEdit(userData);
    } else {
      onSubmitNew(userData);
    }

    setName("");
    setAge("");
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <label>Your name:</label>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} />

        <label>Your age:</label>
        <input type="number" value={age} onChange={(e) => setAge(e.target.value)} />

        <button type="submit">
          {editingUser ? "Cập nhật" : "Thêm mới"}
        </button>

        {editingUser && (
          <button type="button" onClick={cancelEdit} style={{ marginLeft: '10px' }}>
            Hủy sửa
          </button>
        )}
      </form>
    </>
  );
};

export default Useinfor;
