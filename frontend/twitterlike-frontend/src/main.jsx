import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import { Auth0Provider } from "@auth0/auth0-react";

ReactDOM.createRoot(document.getElementById("root")).render(
  <Auth0Provider
    domain="sebredi.us.auth0.com"
    clientId="WSEEUiiMCVUE0NryF10NjrUtvzENFNgt"
    authorizationParams={{
      redirect_uri: window.location.origin,
      audience: "https://twitterlike-api",
      scope: "openid profile email read:posts write:posts read:profile"
    }}
  >
    <App />
  </Auth0Provider>
);