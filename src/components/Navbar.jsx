import { useState } from "react";
import { FaSearch, FaPlus } from "react-icons/fa";

function Navbar({
    addCompany,
    searchTerm,
    setSearchTerm,
  }) {

    

  const [showModal, setShowModal] = useState(false);

  const [company, setCompany] = useState({
    name: "",
    address: "",
    pinCode: "",
    telephone: "",
  });

  

  const handleSave = () => {

    if (
      !company.name ||
      !company.address ||
      !company.pinCode ||
      !company.telephone
    ) {
      alert("Please fill all fields");
      return;
    }

    addCompany({
      id: Date.now(),
      ...company,
      employees: [],
    });

    setCompany({
      name: "",
      address: "",
      pinCode: "",
      telephone: "",
    });

    setShowModal(false);
  };

  return (
    <>
      <div className="bg-white shadow-md px-8 py-5 flex justify-between items-center">

      <h1
  style={{
    color: "blue",
    fontSize: "32px",
    fontWeight: "bold",
  }}
>
  Company Management
</h1>

        <div className="flex items-center gap-4">

          <div className="flex items-center border rounded-lg px-3">

            <FaSearch className="text-gray-400"/>
            <input
  type="text"
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
  className="bg-transparent outline-none p-2"
  placeholder="Search Company..."
/>

          </div>

          <button
            onClick={() => setShowModal(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg flex items-center gap-2"
          >
            <FaPlus />
            Add Company
          </button>

        </div>

      </div>

      {showModal && (

        <div className="fixed inset-0 bg-black/40 flex justify-center items-center">

          <div className="bg-white rounded-xl p-6 w-[420px]">

            <h2 className="text-2xl font-bold text-blue-700 mb-5">
              Add Company
            </h2>

            <input
              className="border w-full p-2 rounded mb-3"
              placeholder="Company Name"
              value={company.name}
              onChange={(e)=>setCompany({...company,name:e.target.value})}
            />

            <input
              className="border w-full p-2 rounded mb-3"
              placeholder="Address"
              value={company.address}
              onChange={(e)=>setCompany({...company,address:e.target.value})}
            />

            <input
              className="border w-full p-2 rounded mb-3"
              placeholder="Pin Code"
              value={company.pinCode}
              onChange={(e)=>setCompany({...company,pinCode:e.target.value})}
            />

            <input
              className="border w-full p-2 rounded mb-5"
              placeholder="Telephone"
              value={company.telephone}
              onChange={(e)=>setCompany({...company,telephone:e.target.value})}
            />

            <div className="flex gap-3">

              <button
                onClick={()=>setShowModal(false)}
                className="flex-1 bg-gray-300 py-2 rounded-lg"
              >
                Cancel
              </button>

              <button
                onClick={handleSave}
                className="flex-1 bg-blue-600 text-white py-2 rounded-lg"
              >
                Save
              </button>

            </div>

          </div>

        </div>

      )}

    </>
  );
}

export default Navbar;