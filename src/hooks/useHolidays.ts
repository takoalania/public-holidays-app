import { useQuery } from "@tanstack/react-query"
import { getHolidays } from "../api/holidays"
import { Holiday } from "../types/apiTypes"

export const useHolidays = (
    year: number,
    countryIsoCode: string,
    languageIsoCode = 'en'
) => {
    return useQuery<Holiday[]>({
        queryKey: ['holidays', year, countryIsoCode, languageIsoCode],
        queryFn: () => getHolidays(year, countryIsoCode, languageIsoCode),
        enabled: !!countryIsoCode,
        staleTime: 1000 * 60 * 60 * 24,
    })
}