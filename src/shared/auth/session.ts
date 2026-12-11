export const jwtAuthorizationScheme = "Trufanov";

const cookieName = "imagines-mundi.auth";
const jwtPattern = /^[\w-]+\.[\w-]+\.[\w-]+$/;

function writeAuthCookie(value: string, maxAge: number) {
    const secure = window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${cookieName}=${value}; Max-Age=${maxAge}; Path=/; SameSite=Strict${secure}`;
}

export function restoreAuthSession() {
    try {
        sessionStorage.removeItem("imagines-mundi.auth");
    } catch {
        // The legacy storage can be unavailable in the browser.
    }
    return getAccessToken();
}

export function setAuthSession(accessToken: string, expiresIn: number) {
    if (!jwtPattern.test(accessToken) || !Number.isSafeInteger(expiresIn) || expiresIn <= 0) {
        throw new Error("Invalid authentication session");
    }

    writeAuthCookie(accessToken, expiresIn);
    if (getAccessToken() !== accessToken) {
        throw new Error("Authentication cookie is unavailable");
    }
}

export function getAccessToken() {
    const prefix = `${cookieName}=`;
    const cookie = document.cookie.split(";").map(value => value.trim()).find(value => value.startsWith(prefix));
    if (!cookie) return;

    const token = cookie.slice(prefix.length);
    if (jwtPattern.test(token)) return token;

    clearAuthSession();
}

export function clearAuthSession() {
    writeAuthCookie("", 0);
}
