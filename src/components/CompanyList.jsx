
import { useState } from "react";

function CompanyList({
    companies,
    setCompanies,
    setSelectedCompany,
  }) {
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [companyToDelete, setCompanyToDelete] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);



  // Delete Company
  const deleteCompany = () => {
    setCompanies(
      companies.filter((company) => company.id !== companyToDelete)
    );

    setShowDeleteModal(false);
    setCompanyToDelete(null);
  };
  const handleAddCompany = () => {
    if (
      !newCompany.name ||
      !newCompany.address ||
      !newCompany.pinCode ||
      !newCompany.telephone
    ) {
      alert("Please fill all fields");
      return;
    }
  
    addCompany({
      id: Date.now(),
      ...newCompany,
      employees: [],
    });
  
    setNewCompany({
      name: "",
      address: "",
      pinCode: "",
      telephone: "",
    });
  
    setShowAddModal(false);
  };

  
  
  return (
    <div className="p-8">
        

<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">

{companies.map((company) => (

<div
key={company.id}
className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
>


<h2
  style={{
    color: "blue",
    fontSize: "26px",
    fontWeight: "bold",
    marginBottom: "15px",
  }}
>
  {company.name}
</h2>

<p className="text-gray-600 mb-2">
  📍 {company.address}
</p>

<p className="text-gray-600 mb-2">
  📞 {company.telephone}
</p>

<p className="font-semibold text-blue-600 mb-5">
  👥 Employees : {company.employees.length}
</p>
<div className="flex gap-3 mt-5">

<button
onClick={() => setSelectedCompany(company)}
className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg"
>
View
</button>
<button
                onClick={() => {
                  setCompanyToDelete(company.id);
                  setShowDeleteModal(true);
                }}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition"
              >
                Delete
              </button>
</div>
</div>

        ))}

        

      </div>

     {/* Delete Confirmation Modal */}
     {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-white rounded-xl p-6 w-96 shadow-xl">
            <h2 className="text-2xl font-bold text-blue-700 mb-4">
              Delete Company
            </h2>

            <p className="text-gray-600 mb-6">
              Are you sure you want to delete this company?
            </p>

            <div className="flex gap-4">
              <button
                onClick={() => {
                  setShowDeleteModal(false);
                  setCompanyToDelete(null);
                }}
                className="flex-1 bg-gray-300 hover:bg-gray-400 py-2 rounded-lg"
              >
                Cancel
              </button>

              <button
                onClick={deleteCompany}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CompanyList;
