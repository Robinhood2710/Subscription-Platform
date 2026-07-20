import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../services/api";

function EditSubscription() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    price: "",
    billingCycle: "monthly",
    renewalDate: "",
    category: "",
  });

  useEffect(() => {
    fetchSubscription();
  }, []);

  const fetchSubscription = async () => {
    try {
      const res = await API.get(`/subscriptions/${id}`);

      setForm({
        name: res.data.subscription.name,
        price: res.data.subscription.price,
        billingCycle: res.data.subscription.billingCycle,
        renewalDate: res.data.subscription.renewalDate.split("T")[0],
        category: res.data.subscription.category,
      });
    } catch (error) {
      console.log(error);
      alert("Failed to load subscription");
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.put(`/subscriptions/${id}`, form);

      alert("Subscription Updated Successfully");

      navigate("/dashboard");
    } catch (error) {
      alert(error.response?.data?.message || "Update Failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">
      <div className="bg-white shadow-xl rounded-xl p-8 w-full max-w-lg">

        <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
          Edit Subscription
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          />

          <input
            type="number"
            name="price"
            value={form.price}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          />

          <select
            name="billingCycle"
            value={form.billingCycle}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          >
            <option value="monthly">Monthly</option>
            <option value="yearly">Yearly</option>
          </select>

          <input
            type="date"
            name="renewalDate"
            value={form.renewalDate}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          />

          <input
            type="text"
            name="category"
            value={form.category}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg"
          >
            Update Subscription
          </button>

        </form>

      </div>
    </div>
  );
}

export default EditSubscription;