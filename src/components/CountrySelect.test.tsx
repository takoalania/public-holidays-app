import { fireEvent, render, screen } from "@testing-library/react";
import { Country } from "../types/apiTypes";
import CountrySelect from "./CountrySelect";

const mockCountries: Country[] = [
  {
    isoCode: 'DE',
    name: [{ language: 'EN', text: 'Germany' }],
    officialLanguages: ['DE'],
  },
  {
    isoCode: 'FR',
    name: [{ language: 'EN', text: 'France' }],
    officialLanguages: ['FR'],
  },
];

describe('CountrySelect', () => {
  it('renders a dropdown with countries', () => {
    render(
      <CountrySelect
        countries={mockCountries}
        selectedCountry="DE"
        loading={false}
        onChange={() => {}}
      />
    );

    expect(screen.getByLabelText(/Select country/i)).toBeInTheDocument();
    expect(screen.getByText('Germany')).toBeInTheDocument();
    expect(screen.getByText('France')).toBeInTheDocument();
  })

  it('calls onChange when a country is selected', () => {
    const onChange = jest.fn();

    render(
      <CountrySelect
        countries={mockCountries}
        selectedCountry="DE"
        loading={false}
        onChange={onChange}
      />
    );

    fireEvent.change(screen.getByRole('combobox'), {
      target: { value: 'FR' },
    });

    expect(onChange).toHaveBeenCalledWith('FR');
  });
})