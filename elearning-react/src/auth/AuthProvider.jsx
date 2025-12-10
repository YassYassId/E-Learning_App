import { createContext, useEffect, useState } from "react";
import keycloak from "../keycloak";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [authenticated, setAuthenticated] = useState(false);
  const [profile, setProfile] = useState(null);
  const [isReady, setIsReady] = useState(false); // IMPORTANT

  useEffect(() => {
    keycloak
      .init({
        onLoad: "login-required",
        checkLoginIframe: true,
        pkceMethod: "S256",
        silentCheckSsoRedirectUri:
          window.location.origin + "/silent-check-sso.html"
      })
      .then(async (auth) => {
        setAuthenticated(auth);

        if (auth) {
          const userInfo = await keycloak.loadUserInfo();
          setProfile(userInfo);

          // Auto-refresh token
          setInterval(() => {
            keycloak
              .updateToken(60)
              .catch(() => keycloak.login());
          }, 20000);
        }

        setIsReady(true); // L’INIT EST TERMINÉ
      });
  }, []);

  // IMPORTANT : empêcher le rendu avant l’init
  if (!isReady) {
    return <p>Loading authentication...</p>;
  }

  return (
    <AuthContext.Provider value={{ keycloak, authenticated, profile }}>
      {children}
    </AuthContext.Provider>
  );
};
