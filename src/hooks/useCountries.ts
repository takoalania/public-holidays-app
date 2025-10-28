import { useQuery } from "@tanstack/react-query"
import { getCountries } from "../api/holidays"
import { Country } from "../types/apiTypes"

export const useCountries = () => {
    return useQuery<Country[]>({
        queryKey: ['countries'],
        queryFn: () => getCountries(),
        staleTime: 1000 * 60 * 60 * 24,
    })
}