import { useMemo, useState } from "react";
import CountrySelect from "./components/CountrySelect";
import { useCountries } from "./hooks/useCountries";
import { useHolidays } from "./hooks/useHolidays";
import HolidaysList from "./components/HolidaysList";

function App() {
  const [selectedCountry, setSelectedCountry] = useState<string>('NL');
  const currentYear = useMemo(() => new Date().getFullYear(), []);

  const {data: countries, isLoading: loadingCountries} = useCountries();
  const { data: holidays, isLoading: loadingHolidays } = useHolidays(currentYear, selectedCountry);

  return (
    <div className="App container margin">
      <CountrySelect
        countries={countries}
        loading={loadingCountries}
        selectedCountry={selectedCountry}
        onChange={setSelectedCountry}
      />
        
      <HolidaysList holidays={holidays} loading={loadingHolidays}/>
    </div>
  );
}

export default App;
