const isLocal =
  typeof window !== "undefined" && window.location.hostname === "localhost";

// ✅ Local: direct Express routes  e.g. http://localhost:5020/getschools
// ✅ Prod:  PHP proxy format       e.g. https://www.alfakidz.com/api/?url=getschools
const BASE = isLocal
  ? "http://localhost:5020"
  : "https://www.alfakidz.com/api/?url=";

const GetbaseUrl_Url = (endpoint) => {
  if (isLocal) {
    return `${BASE}/${endpoint}`; // → http://localhost:5020/getschools
  }
  return `${BASE}${endpoint}`; // → https://www.alfakidz.com/api/?url=getschools
};

export { GetbaseUrl_Url };
