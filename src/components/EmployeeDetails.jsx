import { useState, useEffect } from "react";

function EmployeeDetails({
  company,
  selectedEmployee,
  updateCompany,
  setSelectedEmployee,
}) {
  const [showEditEmployeeModal, setShowEditEmployeeModal] = useState(false);
  const [showDeleteEmployeeModal, setShowDeleteEmployeeModal] = useState(false);
  const [showAddEmployeeModal, setShowAddEmployeeModal] = useState(false);

  const [currentEmployee, setCurrentEmployee] = useState(selectedEmployee);
  const [editEmployee, setEditEmployee] = useState(selectedEmployee);

  const [newEmployee, setNewEmployee] = useState({
    name: "",
    designation: "",
    phone: "",
    email: "",
  });

  // Sync whenever selected employee changes
  useEffect(() => {
    setCurrentEmployee(selectedEmployee);
    setEditEmployee(selectedEmployee);
  }, [selectedEmployee]);

  if (!currentEmployee) return null;

  // =======================
  // Add Employee
  // =======================
  const handleAddEmployee = () => {
    if (
      !newEmployee.name ||
      !newEmployee.designation ||
      !newEmployee.phone ||
      !newEmployee.email
    ) {
      alert("Please fill all fields");
      return;
    }

    const employee = {
      id: Date.now(),
      ...newEmployee,
    };

    const updatedCompany = {
      ...company,
      employees: [...company.employees, employee],
    };

    updateCompany(updatedCompany);

    setCurrentEmployee(employee);
    setSelectedEmployee(employee);

    setNewEmployee({
      name: "",
      designation: "",
      phone: "",
      email: "",
    });

    setShowAddEmployeeModal(false);
  };

  // =======================
  // Update Employee
  // =======================
  const handleUpdateEmployee = () => {
    const updatedEmployees = company.employees.map((emp) =>
      emp.id === editEmployee.id ? editEmployee : emp
    );

    const updatedCompany = {
      ...company,
      employees: updatedEmployees,
    };

    updateCompany(updatedCompany);

    setCurrentEmployee(editEmployee);
    setSelectedEmployee(editEmployee);

    setShowEditEmployeeModal(false);
  };

  // =======================
  // Delete Employee
  // =======================
  const handleDeleteEmployee = () => {
    const updatedEmployees = company.employees.filter(
      (emp) => emp.id !== currentEmployee.id
    );

    const updatedCompany = {
      ...company,
      employees: updatedEmployees,
    };

    updateCompany(updatedCompany);

    if (updatedEmployees.length > 0) {
      setCurrentEmployee(updatedEmployees[0]);
      setSelectedEmployee(updatedEmployees[0]);
    } else {
      setCurrentEmployee(null);
      setSelectedEmployee(null);
    }

    setShowDeleteEmployeeModal(false);
  };
  return (
    <>
      <div className="bg-white rounded-2xl shadow-xl p-8 mt-8 border">
        <div className="flex justify-between mb-6">
          <h2
            style={{
              color: "blue",
              fontSize: "26px",
              fontWeight: "bold",
              marginBottom: "15px",
            }}
          >
            Employee Details
          </h2>
  
          <button
            onClick={() => setShowAddEmployeeModal(true)}
            className="bg-green-600 text-white px-6 py-3 rounded-lg"
          >
            + Add Employee
          </button>
        </div>
  
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-blue-50 rounded-lg p-5">
            <p>Employee Name</p>
            <h3 className="text-2xl font-bold">{currentEmployee?.name}</h3>
          </div>
  
          <div className="bg-blue-50 rounded-lg p-5">
            <p>Designation</p>
            <h3 className="text-2xl font-bold">
              {currentEmployee?.designation}
            </h3>
          </div>
  
          <div className="bg-blue-50 rounded-lg p-5">
            <p>Phone</p>
            <h3 className="text-2xl font-bold">{currentEmployee?.phone}</h3>
          </div>
  
          <div className="bg-blue-50 rounded-lg p-5">
            <p>Email</p>
            <h3 className="text-xl font-bold break-all">
              {currentEmployee?.email}
            </h3>
          </div>
        </div>
  
        <div className="grid grid-cols-2 gap-6 mt-6">
          <button
            onClick={() => {
              setEditEmployee({ ...currentEmployee });
              setShowEditEmployeeModal(true);
            }}
            className="bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg"
          >
            Edit
          </button>
  
          <button
            onClick={() => setShowDeleteEmployeeModal(true)}
            className="bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg"
          >
            Delete
          </button>
        </div>
      </div>
  
      {/* ADD EMPLOYEE */}
      {showAddEmployeeModal && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
          <div className="bg-white p-6 rounded-xl w-[420px]">
            <h2 className="text-2xl font-bold mb-5">Add Employee</h2>
  
            <input
              className="border w-full p-2 rounded mb-3"
              placeholder="Name"
              value={newEmployee.name}
              onChange={(e) =>
                setNewEmployee({
                  ...newEmployee,
                  name: e.target.value,
                })
              }
            />
  
            <input
              className="border w-full p-2 rounded mb-3"
              placeholder="Designation"
              value={newEmployee.designation}
              onChange={(e) =>
                setNewEmployee({
                  ...newEmployee,
                  designation: e.target.value,
                })
              }
            />
  
            <input
              className="border w-full p-2 rounded mb-3"
              placeholder="Phone"
              value={newEmployee.phone}
              onChange={(e) =>
                setNewEmployee({
                  ...newEmployee,
                  phone: e.target.value,
                })
              }
            />
  
            <input
              className="border w-full p-2 rounded mb-5"
              placeholder="Email"
              value={newEmployee.email}
              onChange={(e) =>
                setNewEmployee({
                  ...newEmployee,
                  email: e.target.value,
                })
              }
            />
  
            <div className="flex gap-3">
              <button
                onClick={() => setShowAddEmployeeModal(false)}
                className="flex-1 bg-gray-300 py-2 rounded"
              >
                Cancel
              </button>
  
              <button
                onClick={handleAddEmployee}
                className="flex-1 bg-green-600 text-white py-2 rounded"
              >
                Add
              </button>
            </div>
          </div>
        </div>
      )}
  
      {/* EDIT EMPLOYEE */}
      {showEditEmployeeModal && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
          <div className="bg-white p-6 rounded-xl w-[420px]">
            <h2 className="text-2xl font-bold mb-5">Edit Employee</h2>
  
            <input
              className="border w-full p-2 rounded mb-3"
              value={editEmployee?.name || ""}
              onChange={(e) =>
                setEditEmployee({
                  ...editEmployee,
                  name: e.target.value,
                })
              }
            />
  
            <input
              className="border w-full p-2 rounded mb-3"
              value={editEmployee?.designation || ""}
              onChange={(e) =>
                setEditEmployee({
                  ...editEmployee,
                  designation: e.target.value,
                })
              }
            />
  
            <input
              className="border w-full p-2 rounded mb-3"
              value={editEmployee?.phone || ""}
              onChange={(e) =>
                setEditEmployee({
                  ...editEmployee,
                  phone: e.target.value,
                })
              }
            />
  
            <input
              className="border w-full p-2 rounded mb-5"
              value={editEmployee?.email || ""}
              onChange={(e) =>
                setEditEmployee({
                  ...editEmployee,
                  email: e.target.value,
                })
              }
            />
  
            <div className="flex gap-3">
              <button
                onClick={() => setShowEditEmployeeModal(false)}
                className="flex-1 bg-gray-300 py-2 rounded"
              >
                Cancel
              </button>
  
              <button
                onClick={handleUpdateEmployee}
                className="flex-1 bg-blue-600 text-white py-2 rounded"
              >
                Update
              </button>
            </div>
          </div>
        </div>
      )}
  
      {/* DELETE EMPLOYEE */}
      {showDeleteEmployeeModal && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
          <div className="bg-white p-6 rounded-xl w-[400px]">
            <h2 className="text-2xl font-bold text-red-600 mb-5">
              Delete Employee
            </h2>
  
            <p className="mb-5">
              Are you sure you want to delete{" "}
              <b>{currentEmployee?.name}</b>?
            </p>
  
            <div className="flex gap-3">
              <button
                onClick={() => setShowDeleteEmployeeModal(false)}
                className="flex-1 bg-gray-300 py-2 rounded"
              >
                Cancel
              </button>
  
              <button
                onClick={handleDeleteEmployee}
                className="flex-1 bg-red-600 text-white py-2 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  
  );
}

export default EmployeeDetails;