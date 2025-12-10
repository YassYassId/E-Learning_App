// pages/AdminCourses.jsx
import { useState } from "react";
import api from "../services/api";
import { HiOutlinePlus, HiOutlineCheckCircle, HiOutlineExclamationCircle } from "react-icons/hi";

export default function AdminCourses() {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null); // { type: 'success' | 'error', message: string }

  const createCourse = async () => {
    if (!name.trim()) {
      setStatus({ type: "error", message: "Le nom du cours est requis" });
      return;
    }

    setLoading(true);
    setStatus(null);

    try {
      await api.post("/courses", { name });
      setStatus({ type: "success", message: "Cours créé avec succès ✅" });
      setName("");
    } catch (err) {
      if (err.response?.status === 403) {
        setStatus({ type: "error", message: "Accès refusé : rôle administrateur requis" });
      } else {
        setStatus({ type: "error", message: "Erreur lors de la création du cours" });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Nom du nouveau cours"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && createCourse()}
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          disabled={loading}
        />
        <button
          onClick={createCourse}
          disabled={loading}
          className={`flex items-center px-4 py-2 rounded-lg font-medium transition ${
            loading
              ? "bg-gray-300 cursor-not-allowed"
              : "bg-indigo-600 hover:bg-indigo-700 text-white"
          }`}
        >
          {loading ? (
            <span className="flex items-center">
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Création...
            </span>
          ) : (
            <>
              <HiOutlinePlus className="mr-1" /> Ajouter
            </>
          )}
        </button>
      </div>

      {/* Feedback messages */}
      {status && (
        <div
          className={`flex items-center p-3 rounded-lg ${
            status.type === "success"
              ? "bg-green-100 text-green-800 border border-green-200"
              : "bg-red-100 text-red-800 border border-red-200"
          }`}
        >
          {status.type === "success" ? (
            <HiOutlineCheckCircle className="w-5 h-5 mr-2" />
          ) : (
            <HiOutlineExclamationCircle className="w-5 h-5 mr-2" />
          )}
          <span className="font-medium">{status.message}</span>
        </div>
      )}
    </div>
  );
}