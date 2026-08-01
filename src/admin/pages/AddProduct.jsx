import React, { useState, useEffect } from "react";
import { addProductApi, deleteProductApi, getAllProductApi,  } from "../../services/allApis";
import { toast, ToastContainer } from "react-toastify";
import AdminSidebar from "../components/AdminSidebar";
import { serverUrl } from "../../services/serverUrl"; // IMPORTANT for image path

const AddProduct = () => {
  const [products, setProducts] = useState([]);
  const [previewList, setPreviewList] = useState([]);
  const [token, setToken] = useState("");

  const [form, setForm] = useState({
    Pname: "",
    price: "",
    category: "",
    description: "",
    uploadedImg: [],
  });

  // Fetch all products
  const getAllProducts = async (tok) => {
    const reqHeader = {
      Authorization: `Bearer ${tok}`,
    };

    try {
      const result = await getAllProductApi(reqHeader);

      if (result.status === 200) {
        setProducts(result.data);
      }
    } catch (err) {
      console.log("Error fetching products:", err);
    }
  };

  // Upload multiple images + preview
  const handleUpload = (e) => {
    const files = Array.from(e.target.files);

    setForm((prev) => ({
      ...prev,
      uploadedImg: [...prev.uploadedImg, ...files],
    }));

    const previews = files.map((file) => URL.createObjectURL(file));
    setPreviewList((prev) => [...prev, ...previews]);
  };

  // Add product
  const handleAdd = async (e) => {
    e.preventDefault();

    const { Pname, price, category, description, uploadedImg } = form;

    if (!Pname || !price || !category || !description || uploadedImg.length === 0) {
      toast.info("All fields required!");
      return;
    }

    const reqHeader = {
      Authorization: `Bearer ${token}`,
    };

    const reqBody = new FormData();

    for (let key in form) {
      if (key !== "uploadedImg") {
        reqBody.append(key, form[key]);
      } else {
        form.uploadedImg.forEach((file) => reqBody.append("uploadedImg", file));
      }
    }

    const result = await addProductApi(reqBody, reqHeader);

    if (result.status === 200) {
      toast.success("Product added!");

      setForm({
        Pname: "",
        price: "",
        category: "",
        description: "",
        uploadedImg: [],
      });

      setPreviewList([]);

      getAllProducts(token);
    }
  };

  const handleDelete = async (id) => {
    const reqHeader = {
      Authorization: `Bearer ${token}`,
    };

    const result = await deleteProductApi(id, reqHeader);

    if (result.status === 200) {
      toast.success("Product deleted");
      getAllProducts(token);
    }
  };

  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      const tok = sessionStorage.getItem("token");
      setToken(tok);
      getAllProducts(tok);
    }
  }, []);

  return (
    <div className="grid grid-cols-[250px_1fr] h-screen">
      <AdminSidebar />

      <div className="bg-gray-50 py-10 px-6 overflow-y-auto">
        <h1 className="text-3xl font-bold mb-8 text-gray-800 text-center">
          🛍️ Add Product
        </h1>

        <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-lg">
          <input
            type="text"
            value={form.Pname}
            onChange={(e) => setForm({ ...form, Pname: e.target.value })}
            placeholder="Product Name"
            className="border p-3 rounded-lg w-full mb-3"
          />

          <input
            type="number"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            placeholder="Price"
            className="border p-3 rounded-lg w-full mb-3"
          />

          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="border p-3 rounded-lg w-full mb-3"
          >
            <option value="">Select Category</option>
            <option value="Furniture">Furniture</option>
            <option value="Lighting">Lighting</option>
            <option value="Decor items">Decor Items</option>
          </select>

          <textarea
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            rows="3"
            className="border p-3 rounded-lg w-full mb-3"
            placeholder="Description"
          />

          <input
            type="file"
            multiple
            onChange={handleUpload}
            className="border p-3 rounded-lg w-full"
          />

          {previewList.length > 0 && (
            <div className="grid grid-cols-3 gap-4 mt-4">
              {previewList.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  className="rounded-xl shadow-lg w-full h-32 object-cover"
                />
              ))}
            </div>
          )}

          <button
            onClick={handleAdd}
            className="w-full bg-green-600 text-white py-3 rounded-lg mt-5 hover:bg-green-700"
          >
            ➕ Add Product
          </button>
        </div>

        <h2 className="text-2xl font-bold mt-10 mb-5">📦 All Products</h2>

        <div className="grid grid-cols-4 gap-6">
          {products.length > 0 ? (
            products.map((prod) => (
              <div key={prod._id} className="bg-white p-4 rounded-xl shadow-lg">
                <img
                  src={`${serverUrl}/uploads/${prod.uploadImg[0]}`}
                  className="w-full h-40 object-cover rounded-lg"
                />

                <h3 className="font-bold text-lg mt-2">{prod.Pname}</h3>
                <p className="text-gray-600">{prod.category}</p>

                <button
                  onClick={() => handleDelete(prod._id)}
                  className="bg-red-600 w-full text-white py-2 rounded-lg mt-3 hover:bg-red-700"
                >
                  Delete
                </button>
              </div>
            ))
          ) : (
            <p>No products added yet.</p>
          )}
        </div>

        <ToastContainer />
      </div>
    </div>
  );
};

export default AddProduct;
