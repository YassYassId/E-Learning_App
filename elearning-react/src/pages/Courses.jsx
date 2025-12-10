// pages/Courses.jsx
import { useEffect, useState } from "react";
import api from "../services/api";
import { HiOutlineXCircle } from "react-icons/hi";

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await api.get("/courses");
        setCourses(res.data || []);
      } catch (err) {
        console.error("Erreur lors du chargement des cours", err);
        setError("Impossible de charger les cours. Réessayez plus tard.");
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mb-2"></div>
        <p className="text-gray-500">Chargement des cours...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-6">
        <HiOutlineXCircle className="mx-auto text-red-500 w-10 h-10 mb-2" />
        <p className="text-red-600 font-medium">{error}</p>
      </div>
    );
  }

  return (
    <div>
      {courses.length === 0 ? (
        <p className="text-gray-500 italic">Aucun cours disponible pour le moment.</p>
      ) : (
        <ul className="space-y-2">
          {courses.map((course, i) => (
            <li
              key={i}
              className="flex items-center p-3 bg-gray-50 rounded-lg border-l-4 border-indigo-500 shadow-sm hover:bg-indigo-50 transition"
            >
              <span className="text-indigo-700 font-medium">{course}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}