// components/ProtectedRoute.jsx
import { useContext } from "react";
import { AuthContext } from "../auth/AuthProvider";
import useRoles from "../hooks/useRoles";
import { HiOutlineLockClosed } from "react-icons/hi";

export default function ProtectedRoute({ allowedRoles, children }) {
  const { profile } = useContext(AuthContext);
  const userRoles = useRoles();

  const hasAccess = profile && userRoles && allowedRoles.some((role) => userRoles.includes(role));

  if (!profile) {
    return (
      <div className="bg-white rounded-xl shadow p-6 text-center">
        <HiOutlineLockClosed className="mx-auto text-gray-400 w-12 h-12 mb-3" />
        <p className="text-gray-600">Veuillez vous connecter pour accéder à cette section.</p>
      </div>
    );
  }

  if (!hasAccess) {
    return (
      <div className="bg-white rounded-xl shadow p-6 text-center">
        <HiOutlineLockClosed className="mx-auto text-amber-500 w-12 h-12 mb-3" />
        <p className="text-amber-700 font-medium">Accès refusé</p>
        <p className="text-gray-600 mt-1">Vous n’avez pas les autorisations nécessaires.</p>
      </div>
    );
  }

  return <>{children}</>;
}