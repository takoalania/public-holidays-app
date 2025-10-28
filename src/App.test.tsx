import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import App from './App';
import * as holidaysAPI from './api/holidays';
import { Country, Holiday } from './types/apiTypes';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

jest.mock('./api/holidays');

const mockCountries: Country[] = [
  {
    isoCode: 'NL',
    name: [{ language: 'EN', text: 'Netherlands (the)' }],
    officialLanguages: ['NL'],
  },
  {
    isoCode: 'DE',
    name: [{ language: 'EN', text: 'Germany' }],
    officialLanguages: ['DE'],
  },
];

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

beforeEach(() => {
  jest.resetAllMocks();
});

test('renders app and loads countries and holidays', async () => {
  (holidaysAPI.getCountries as jest.Mock).mockResolvedValue(mockCountries);
  (holidaysAPI.getHolidays as jest.Mock).mockResolvedValue(mockHolidays);

  const queryClient = new QueryClient();

  render(
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  );

  expect(screen.getByLabelText(/Select country/i)).toBeInTheDocument();
  expect(await screen.findByText(/Germany/)).toBeInTheDocument();
  expect(await screen.findByText(/New Year’s Day/)).toBeInTheDocument();
});
