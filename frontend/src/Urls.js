const isLocal =
  typeof window !== "undefined" &&
  window.location.hostname === "localhost";
 
const BASE = isLocal
  ? "http://localhost:5020"
  : "https://www.alfakidz.com/api/?url=";
 
const GetbaseUrl_Url = (endpoint) => {
  const clean = endpoint.replace(/^\/+/, "");
 
  if (isLocal) {
    return `${BASE}/${clean}`; 
  }
  return `${BASE}${clean}`;
};
 
export { GetbaseUrl_Url };