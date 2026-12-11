import axios from "axios";
import { getAccessToken, jwtAuthorizationScheme } from "../auth/session";

export const apiClient = axios.create();

apiClient.interceptors.request.use(config => {
    const url = new URL(apiClient.getUri(config), document.baseURI);
    if (url.origin !== window.location.origin || !url.pathname.startsWith("/api/")) {
        return config;
    }

    const token = getAccessToken();
    if (token) {
        config.headers.set("Authorization", `${jwtAuthorizationScheme} ${token}`);
    }
    return config;
});
