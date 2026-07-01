import { useState, useEffect } from "react";
import EmployeeDetails from "./EmployeeDetails";

function CompanyDetails({ company, updateCompany }) {
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  // Selected employee ko latest company data se sync rakho
  useEffect(() => {
    if (!selectedEmployee) return;

    const latestEmployee = company.employees.find(
      (emp) => emp.id === selectedEmployee.id
    );

    if (latestEmployee) {
      setSelectedEmployee(latestEmployee);
    } else {
      // Employee delete ho gaya
      setSelectedEmployee(null);
    }
  }, [company]);

  if (!company) return null;

  return (
    <div className="p-8">
      {/* Company Details */}
      <div className="bg-white rounded-xl shadow-lg p-6">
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

        <p className="mb-2">
          <b>Address:</b> {company.address}
        </p>

        <p className="mb-2">
          <b>Pin Code:</b> {company.pinCode}
        </p>

        <p className="mb-5">
          <b>Telephone:</b> {company.telephone}
        </p>

        <h3 className="text-2xl font-bold text-blue-600 mb-4">
          Employees
        </h3>

        {company.employees.map((emp) => (
          <div
            key={emp.id}
            className="flex justify-between items-center border rounded-lg p-4 mb-3"
          >
            <div>
              <h4 className="font-bold">{emp.name}</h4>
              <p className="text-gray-500">{emp.designation}</p>
            </div>

            <button
              onClick={() => setSelectedEmployee(emp)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
            >
              View
            </button>
          </div>
        ))}
      </div>

      {selectedEmployee && (
       <EmployeeDetails
       company={company}
       selectedEmployee={selectedEmployee}
       updateCompany={updateCompany}
       setSelectedEmployee={setSelectedEmployee}
   />
      )}
    </div>
  );
}

export default CompanyDetails;