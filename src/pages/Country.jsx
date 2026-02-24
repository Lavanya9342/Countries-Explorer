import React, { useEffect, useState, useTransition } from "react";
import { getCountryData } from "../api/postApi";
import { CountryCard } from "../components/Layout/CountryCard";
import {SearchFilter} from "../components/UI/SearchFilter"
import { Loader } from "../components/UI/Loader";





export const Country = () => {
  const [isPending, startTransition] = useTransition();
  const [countries, setCountries] = useState([]);
  const[search,setSearch]=useState();
  const[filter,setFilter]=useState("all");

  useEffect(() => {
    // Fetch country data inside useEffect
    const fetchData = async () => {
      try {
        const res = await getCountryData();
        startTransition(() => {
          setCountries(res.data);  // Store the country data
        });
      } catch (error) {
        console.error("Error fetching country data:", error);
      }
    };

    fetchData();
  }, []);

  if (isPending) return <Loader />; 


  const searchCountry=(country)=>{
    if(search){
        return country.name.common.toLowerCase().includes(search.toLowerCase());
    }
    return country;
    }
    const filterRegion=(country)=>{
        if(filter==="all") return country;
        return country.region===filter;
    }
 const filterCountries= countries.filter((country)=>searchCountry(country) && filterRegion(country));


  return (

    <section className="country-section">
        <SearchFilter   search={search}setSearch={setSearch} filter={filter}setFilter={setFilter}countries={countries} setCountries={setCountries}/>
    
      <ul className="grid grid-four-cols">
        {filterCountries.map((curCountry,index) => {
          return <CountryCard country={curCountry} key={index}/>
})}
      </ul>
    </section>
  );
};
