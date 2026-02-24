import axios from "axios";

// Create axios instance with the correct baseURL
const api = axios.create({
  baseURL: "https://restcountries.com/v3.1" // Correct baseURL here
});

// API call to get country data
export const getCountryData = () => {
  return api.get("/all?fields=name,population,region,capital,flags"); // Relative path
};


// API call to get country data by name
export const getCountryIndData = (name) => {
    return api.get(`/name/${name}?fullText=true&fields=name,population,region,subregion,tld,currencies,languages,borders,capital,flags`);
};




