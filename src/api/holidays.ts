import { Country, Holiday } from "../types/apiTypes";

const BASE_URL = 'https://openholidaysapi.org';

export const getCountries = async(languageIsoCode = 'en'): Promise<Country[]> => {
    const res = await fetch(`${BASE_URL}/Countries?languageIsoCode=${languageIsoCode}`);

    if (!res.ok) throw new Error('Failed to fetch countries');

    return res.json();
}

export const getHolidays = async(
    year: number,
    countryIsoCode: string,
    languageIsoCode = 'en'
): Promise<Holiday[]> => {
    const validFrom = `${year}-01-01`;
    const validTo = `${year}-12-31`;

    const res = await fetch(
        `https://openholidaysapi.org/PublicHolidays?countryIsoCode=${countryIsoCode}&validFrom=${validFrom}&validTo=${validTo}&languageIsoCode=${languageIsoCode}`
    );
    
    if (!res.ok) throw new Error('Failed to fetch holidays');

    return res.json();
}