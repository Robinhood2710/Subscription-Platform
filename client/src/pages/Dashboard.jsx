import { useEffect, useState } from "react";
import API from "../services/api";
import { Link, useNavigate } from "react-router-dom";
import SubscriptionChart from "../components/SubscriptionChart";
import toast from "react-hot-toast";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
function Dashboard() {
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("");
  const [dark, setDark] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    fetchSubscriptions();
  }, []);

  const fetchSubscriptions = async () => {
  try {
    setLoading(true);

    const res = await API.get("/subscriptions");

    setSubscriptions(res.data.subscriptions);
  } catch (error) {
    console.log(error);
  } finally {
    setLoading(false);
  }
};

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this subscription?"))
      return;

    try {
      await API.delete(`/subscriptions/${id}`);
toast.success("Subscription Deleted Successfully");      fetchSubscriptions();
    } catch (error) {
      console.log(error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const exportToExcel = () => {
  const data = subscriptions.map((sub) => ({
    Name: sub.name,
    Price: sub.price,
    Billing: sub.billingCycle,
    Category: sub.category,
    RenewalDate: new Date(sub.renewalDate).toLocaleDateString(),
  }));

  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(workbook, worksheet, "Subscriptions");

  const excelBuffer = XLSX.write(workbook, {
    bookType: "xlsx",
    type: "array",
  });

  const file = new Blob([excelBuffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  saveAs(file, "Subscriptions.xlsx");
};

const exportToPDF = () => {
  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.text("Subscription Report", 14, 20);

  autoTable(doc, {
    startY: 30,
    head: [["Name", "Price", "Billing", "Category", "Renewal"]],
    body: subscriptions.map((sub) => [
      sub.name,
      `₹${sub.price}`,
      sub.billingCycle,
      sub.category,
      new Date(sub.renewalDate).toLocaleDateString(),
    ]),
  });

  doc.save("Subscriptions.pdf");
};
  if (loading) {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-600 border-t-transparent"></div>
    </div>
  );
}
  

  const totalSubscriptions = subscriptions.length;

  const totalMonthlyCost = subscriptions
    .filter((sub) => sub.billingCycle === "monthly")
    .reduce((sum, sub) => sum + Number(sub.price), 0);

  const totalYearlyCost = subscriptions
    .filter((sub) => sub.billingCycle === "yearly")
    .reduce((sum, sub) => sum + Number(sub.price), 0);
    const getDaysLeft = (renewalDate) => {
  const today = new Date();
  const renewal = new Date(renewalDate);

  const diff = renewal - today;

  return Math.ceil(diff / (1000 * 60 * 60 * 24));
};


  return (
    
    // <div className="min-h-screen bg-gray-100 p-8">
    
    <div
  className={`min-h-screen p-8 ${
    dark ? "bg-gray-900 text-white" : "bg-gray-100 text-black"
  }`}
>
      <div className={dark ? "dark bg-gray-900 text-white" : "bg-gray-100"}></div>

      {/* Header */}
      <button
  onClick={() => setDark(!dark)}
  className="bg-gray-800 text-white px-4 py-2 rounded-lg"
>
  {dark ? "☀️ Light" : "🌙 Dark"}
</button>
      <div className="flex flex-col md:flex-row justify-between items-center mb-8">

        <h1 className="text-4xl font-bold text-blue-600">
          Subscription Dashboard
        </h1>

        <div className="flex gap-3 mt-4 md:mt-0">
          <Link to="/add">
            <button className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg">
              + Add Subscription
            </button>
          </Link>

          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg"
          >
            Logout
          </button>
          <button
  onClick={exportToExcel}
  className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
>
  Export Excel
</button>
<button
  onClick={exportToPDF}
  className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2 rounded-lg"
>
  Export PDF
</button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">

        <div className="bg-white shadow-lg rounded-xl p-6">
          <h3 className="text-gray-500">
            Total Subscriptions
          </h3>

          <h2 className="text-3xl font-bold text-blue-600 mt-2">
            {totalSubscriptions}
          </h2>
        </div>

        <div className="bg-white shadow-lg rounded-xl p-6">
          <h3 className="text-gray-500">
            Monthly Cost
          </h3>

          <h2 className="text-3xl font-bold text-green-600 mt-2">
            ₹ {totalMonthlyCost}
          </h2>
        </div>

        <div className="bg-white shadow-lg rounded-xl p-6">
          <h3 className="text-gray-500">
            Yearly Cost
          </h3>

          <h2 className="text-3xl font-bold text-purple-600 mt-2">
            ₹ {totalYearlyCost}
          </h2>
        </div>

      </div>
      <SubscriptionChart subscriptions={subscriptions} />

      {/* Search + Filter + Sort */}

<div className="flex flex-wrap gap-4 mb-8">

  <input
    type="text"
    placeholder="🔍 Search Subscription..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    className="flex-1 min-w-[250px] p-3 rounded-lg border bg-white"
  />

  <select
    value={category}
    onChange={(e) => setCategory(e.target.value)}
    className="p-3 rounded-lg border bg-white"
  >
    <option value="All">All Categories</option>
    <option value="Entertainment">Entertainment</option>
    <option value="Music">Music</option>
    <option value="Education">Education</option>
    <option value="Cloud">Cloud</option>
    <option value="Productivity">Productivity</option>
  </select>

  <select
    value={sort}
    onChange={(e) => setSort(e.target.value)}
    className="p-3 rounded-lg border bg-white"
  >
    <option value="">Sort By</option>
    <option value="low">Price: Low → High</option>
    <option value="high">Price: High → Low</option>
  </select>

</div>
      {/* Subscription List */}

      {subscriptions.length === 0 ? (

        <div className="bg-white rounded-xl shadow-md p-10 text-center">
          <h2 className="text-xl font-semibold">
            No Subscription Found
          </h2>
        </div>

      ) : (

       subscriptions
  .filter((sub) =>
    sub.name.toLowerCase().includes(search.toLowerCase())
  )
  .filter((sub) =>
    category === "All" ? true : sub.category === category
  )
  .map((sub) => (
         

            <div
              key={sub._id}
              className="bg-white shadow-lg rounded-xl p-6 mb-5"
            >

              <div className="flex justify-between items-center">

                <div>

                  <h2 className="text-2xl font-bold">
                    {sub.name}
                  </h2>

                  <p className="text-gray-600 mt-2">
                    ₹ {sub.price}
                  </p>

                  <p className="text-gray-600">
                    {sub.billingCycle}
                  </p>

                  <p className="text-gray-600">
                    {sub.category}
                  </p>
                  <p className="mt-2">
  {new Date(sub.renewalDate) > new Date() ? (
    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
      Active
    </span>
  ) : (
    <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm">
      Expired
    </span>
  )}
</p>

                </div>

                <div className="flex gap-3">

                  <Link to={`/edit/${sub._id}`}>
                    <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg">
                      Edit
                    </button>
                  </Link>

                  <button
                    onClick={() => handleDelete(sub._id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
                  >
                    Delete
                  </button>

                </div>

              </div>

            </div>

          ))

      )}

    </div>
  );
}

export default Dashboard;