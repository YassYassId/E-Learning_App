import { useEffect, useState } from "react";
import axios from "axios";
import keycloak from "../keycloak"; // vérifie ton import

export default function useRoles() {
  const [roles, setRoles] = useState([]);

  useEffect(() => {
    if (!keycloak || !keycloak.token) {
      return; // token pas prêt encore
    }

    axios.get("http://localhost:8081/me", {
      headers: {
        Authorization: `Bearer ${keycloak.token}`,
      },
    })
    .then(res => setRoles(res.data.roles))
    .catch(err => console.error(err));
  }, [keycloak?.token]); // important : re-run après init

  return roles;
}
