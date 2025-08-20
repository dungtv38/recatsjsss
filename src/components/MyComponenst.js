import React, { useState } from "react";
import Useinfor from "./Useinfor";
import Displayinfor from "./Displayinfor";
import { toast } from 'react-toastify';

const MyComponent = () => {
  const [listuser, setListuser] = useState([
 
  ]
  );
  const [editingUser, setEditingUser] = useState(null);

  const cancelEdit = () => {
    setEditingUser(null); // ✅ reset lại form về chế độ thêm mới
  };
  const handleEditUser = (updatedUser) => {
    const updatedList = listuser.map((user) =>
      user.id === editingUser.id ? { ...user, ...updatedUser } : user
    );
    setListuser(updatedList);
    setEditingUser(null); // reset sau khi sửa xong
    toast.success("Cập nhật thành công!");
  };



  const handsumbituser = (userobj) => {
    const newUser = {
      ...userobj,
      id: Math.floor(Math.random() * 10000),
    };
    setListuser([newUser, ...listuser]);
  };

  const handleDelete = (userId) => {
    const updatedList = listuser.filter((item) => item.id !== userId);
    setListuser(updatedList);
    toast.success("delete sucecs");
  };
  const handleStartEdit = (user) => {
    setEditingUser(user);
  };

  return (
    <>
      <Useinfor onSubmitNew={handsumbituser}
        onEdit={handleEditUser}
        editingUser={editingUser}
        cancelEdit={cancelEdit}
      />
      <br />
      <Displayinfor listuser={listuser} handleDelete={handleDelete} handleEdit={handleStartEdit} />
    </>
  );
};

export default MyComponent;
