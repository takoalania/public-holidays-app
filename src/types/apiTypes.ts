export interface TranslatedText {
  language: string;  
  text: string;
}

export interface Country {
    isoCode: string,
    name: TranslatedText[];  
    officialLanguages: string[];
}

export interface Holiday {
  id: string;
  startDate: string;
  endDate: string;
  type: string;
  name: TranslatedText[];
  regionalScope: string;
  temporalScope: string;
  nationwide: boolean;
  schoolHoliday: boolean;
}
