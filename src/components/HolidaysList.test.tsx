import { render, screen } from '@testing-library/react';
import HolidaysList from './HolidaysList';
import { Holiday } from '../types/apiTypes';

const mockHolidays: Holiday[] = [
  {
    id: '1',
    startDate: '2025-01-01',
    endDate: '2025-01-01',
    type: 'Public',
    name: [{ language: 'EN', text: 'New Year’s Day' }],
    regionalScope: 'National',
    temporalScope: 'FullDay',
    nationwide: true,
    schoolHoliday: false,
  },
];

describe('HolidaysList', () => {
    it('renders loading message', () => {
        render(<HolidaysList loading={true} holidays={[]} />);

        expect(screen.getByText(/loading holidays/i)).toBeInTheDocument();
    })

    it('shows "No holidays found" if empty', () => {
        render(<HolidaysList loading={false} holidays={[]} />);

        expect(screen.getByText(/no holidays found/i)).toBeInTheDocument();
    });

    it('renders holidays list', () => {
        render(<HolidaysList loading={false} holidays={mockHolidays} />);

        expect(screen.getByText(/New Year’s Day/)).toBeInTheDocument();
        
        const startDate = mockHolidays[0].startDate;
        expect(screen.getByText((text) => text.includes(startDate))).toBeInTheDocument();
    })
})