import React from 'react'
import { Holiday } from '../types/apiTypes'
import { getTranslatedText } from '../utils/getTranslatedText';

interface Props {
    holidays?: Holiday[],
    loading: boolean,
}

const HolidaysList = ({holidays, loading}: Props) => {
    if (loading) return <p>Loading holidays...</p>;
    if (!holidays || holidays.length === 0) return <p>No holidays found.</p>;

  return (
    <ul className="paper">
        {holidays.map((holiday) => (
            <li key={holiday.id}>
                <strong>{getTranslatedText(holiday.name)}</strong> – {holiday.startDate}
            </li>
        ))}
    </ul>
  )
}

export default HolidaysList