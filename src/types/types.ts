export interface Launch {
  id: string;
  name: string;
  date_utc: string;
  details: string;
  success: boolean;

  links: {
    patch: {
      small: string | null;
      large: string | null;
    };

    webcast: string | null;
    wikipedia: string | null;
    article: string | null;
    youtube_id: string | null;
  };
}
