# Public Holidays App 🇳🇱🇩🇪🇫🇷

A React + TypeScript app that lets users view public holidays by country and year, using the [OpenHolidays API](https://www.openholidaysapi.org).

## Features

- 📅 Country selector with real-time API fetch  
- 🧠 React Query for caching and state management  
- 🎨 PaperCSS for clean, hand-drawn UI  
- 🧪 Tested with Jest + React Testing Library  

## Tech Stack

- React (CRA + TypeScript)  
- React Query (TanStack)  
- PaperCSS  
- OpenHolidays API  
- Jest & React Testing Library  

## Setup

```bash
npm install
npm start
```

## 🧪 Testing

This project includes a comprehensive test suite written with **Jest** and **React Testing Library**.

### Run all tests:
```bash
npm test
```

### Run a specific test file:
```bash
npm test CountrySelect
```

### Test coverage report:
```bash
npm test -- --coverage
```

### What’s covered:
- **Unit tests** for reusable components like `CountrySelect` and `HolidaysList`
- **Integration tests** for `App.tsx`, ensuring full data flow (country selection → holiday list)
- **Mocked API calls** using Jest mocks for the OpenHolidays API

---

✅ All tests pass successfully and run automatically on each code change via Jest’s watch mode.