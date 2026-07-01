import { useState, useEffect } from "react";
import companiesData from "./data/companies";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import CompanyList from "./components/CompanyList";
import CompanyDetails from "./components/CompanyDetails";

function App() {
  // Load data from LocalStorage
  const [companies, setCompanies] = useState(() => {
    const savedData = localStorage.getItem("companies");
    return savedData ? JSON.parse(savedData) : companiesData;
  });

  // Save data in LocalStorage
  useEffect(() => {
    localStorage.setItem("companies", JSON.stringify(companies));
  }, [companies]);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCompany, setSelectedCompany] = useState(null);

  // Add Company
  const addCompany = (company) => {
    const newCompany = {
      ...company,
      id: Date.now(),
      employees: company.employees || [],
    };

    setCompanies((prev) => [...prev, newCompany]);
  };

  // Update Company
  const updateCompany = (updatedCompany) => {
    setCompanies((prevCompanies) => {
      const updatedCompanies = prevCompanies.map((company) =>
        company.id === updatedCompany.id ? updatedCompany : company
      );

      // Refresh selected company
      setSelectedCompany(updatedCompany);

      return updatedCompanies;
    });
  };

  // Search
  const filteredCompanies = companies.filter((company) =>
    company.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex bg-gray-100 min-h-screen">
      <Sidebar />

      <div className="flex-1">
        {/* Navbar */}
        <Navbar
          addCompany={addCompany}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />

        {/* Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
          <div className="bg-blue-600 text-white rounded-xl p-6 shadow-lg">
            <h3>Total Companies</h3>
            <p className="text-4xl font-bold">{companies.length}</p>
          </div>

          <div className="bg-green-600 text-white rounded-xl p-6 shadow-lg">
            <h3>Total Employees</h3>
            <p className="text-4xl font-bold">
              {companies.reduce(
                (total, company) => total + company.employees.length,
                0
              )}
            </p>
          </div>

          <div className="bg-purple-600 text-white rounded-xl p-6 shadow-lg">
            <h3>Total Contacts</h3>
            <p className="text-4xl font-bold">
              {companies.reduce(
                (total, company) => total + company.employees.length,
                0
              )}
            </p>
          </div>
        </div>

        {/* Company List */}
        <CompanyList
          companies={filteredCompanies}
          setCompanies={setCompanies}
          setSelectedCompany={setSelectedCompany}
        />

        {/* Company Details */}
        {selectedCompany && (
          <CompanyDetails
            company={selectedCompany}
            updateCompany={updateCompany}
          />
        )}
      </div>
    </div>
  );
}

export default App;