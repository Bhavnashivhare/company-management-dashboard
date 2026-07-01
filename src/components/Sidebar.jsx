import { FaBuilding, FaHome } from "react-icons/fa";

function Sidebar() {
  return (
    <div className="w-64 min-h-screen bg-blue-700 text-white p-6">

      <h1 className="text-3xl font-bold mb-12 flex items-center gap-2">
        🏢 Company Data
      </h1>

      <div className="space-y-4">

        <div className="flex items-center gap-3 hover:bg-blue-600 p-3 rounded-lg cursor-pointer">
          <FaHome />
          Dashboard
        </div>

        <div className="flex items-center gap-3 hover:bg-blue-600 p-3 rounded-lg cursor-pointer">
          <FaBuilding />
          Companies
        </div>

      </div>

    </div>
  );
}

export default Sidebar;