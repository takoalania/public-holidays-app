import { count } from "console";
import { Country } from "../types/apiTypes";
import { loadavg } from "os";
import { getTranslatedText } from "../utils/getTranslatedText";

interface Props {
    countries?: Country[],
    loading: boolean,
    selectedCountry: string,
    onChange: (value: string) => void;
}

const CountrySelect = ({countries, loading, selectedCountry, onChange}: Props) => {
  return (
    <div className="form-group">
        <label htmlFor="country">Select country:</label>
        <select
            id="country"
            value={selectedCountry} 
            onChange={(e) => onChange(e.target.value)}
            disabled={loading}>
            {countries?.map((country) => {
                return (
                    <option key={country.isoCode} value={country.isoCode}>
                        {getTranslatedText(country.name)}
                    </option>
                );
            })}
        </select>
    </div>
  )
}

export default CountrySelect