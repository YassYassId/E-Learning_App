// App.jsx
import { useContext } from "react";
import { AuthContext } from "./auth/AuthProvider";
import useRoles from "./hooks/useRoles";
import Courses from "./pages/Courses";
import AdminCourses from "./pages/AdminCourses";
import ProtectedRoute from "./components/ProtectedRoute";
import { HiOutlineLogout } from "react-icons/hi";

export default function App() {
  const { profile, keycloak } = useContext(AuthContext);
  const roles = useRoles();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-indigo-700 flex items-center">
            <span className="bg-indigo-600 text-white px-2 py-1 rounded mr-2">🎓</span>
            E-Learning Platform
          </h1>

          {profile && (
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="font-medium text-gray-800">
                  {profile.given_name} {profile.family_name}
                </p>
                <p className="text-sm text-gray-500">{profile.email}</p>
                <p className="text-xs text-indigo-600 font-semibold">
                  Rôles : {(roles || []).join(", ")}
                </p>
              </div>
              <button
                onClick={() => keycloak.logout()}
                className="flex items-center text-gray-600 hover:text-indigo-600 transition"
                aria-label="Déconnexion"
              >
                <HiOutlineLogout className="w-5 h-5 mr-1" />
                Déconnexion
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-6">Sections</h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ProtectedRoute allowedRoles={["ROLE_STUDENT", "ROLE_ADMIN"]}>
            <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                <span className="bg-green-100 text-green-800 w-6 h-6 rounded-full flex items-center justify-center mr-2 text-sm">📚</span>
                Cours disponibles
              </h3>
              <Courses />
            </div>
          </ProtectedRoute>

          <ProtectedRoute allowedRoles={["ROLE_ADMIN"]}>
            <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                <span className="bg-amber-100 text-amber-800 w-6 h-6 rounded-full flex items-center justify-center mr-2 text-sm">🛠️</span>
                Gestion des cours (Admin)
              </h3>
              <AdminCourses />
            </div>
          </ProtectedRoute>
        </div>
      </main>

      <footer className="mt-12 py-6 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} — Plateforme E-Learning | ENSET
      </footer>
    </div>
  );
}