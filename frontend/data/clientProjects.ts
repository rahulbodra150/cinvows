export interface ClientProject {
  id: number;
  clientNames: string;
  category: "Weddings" | "Pre Wedding" | "Cinematic Films";
  location: string;
  coverImage: string;
  highlights: string[];
  weddingTeaserUrl: string | null;
  weddingFilmUrl: string | null;
  hasWeddingFilm: boolean;
}

export const clientProjects: ClientProject[] = [
  {
    id: 1,
    clientNames: "Sarah & Michael",
    category: "Weddings",
    location: "Tuscany, Italy",
    coverImage: "https://images.unsplash.com/photo-1625415002553-f23e2d1c05a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwY291cGxlJTIwb3V0ZG9vciUyMHBvcnRyYWl0fGVufDF8fHx8MTc3MzY0OTE4Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    highlights: [
      "https://images.unsplash.com/photo-1625415002553-f23e2d1c05a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwY291cGxlJTIwb3V0ZG9vciUyMHBvcnRyYWl0fGVufDF8fHx8MTc3MzY0OTE4Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1769500810743-5e5dd4fd5848?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3ZWRkaW5nJTIwYnJpZGUlMjBncm9vbSUyMHBvcnRyYWl0fGVufDF8fHx8MTc3MzY2MzE5MHww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1766113482635-832ecc8ce8fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwY291cGxlJTIwZGFuY2luZ3xlbnwxfHx8fDE3NzI3MTgwNzF8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1584126467121-0db1e6bb47a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmlkZSUyMGdldHRpbmclMjByZWFkeSUyMHdlZGRpbmd8ZW58MXx8fHwxNzcyNzE4MDcxfDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1555475809-0cc59e0f1a6c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwcmluZ3MlMjBjZXJlbW9ueXxlbnwxfHx8fDE3NzI3MTgwNzF8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1664312696723-173130983e27?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwYm91cXVldCUyMGZsb3dlcnN8ZW58MXx8fHwxNzcyNjU1NDQ2fDA&ixlib=rb-4.1.0&q=80&w=1080"
    ],
    weddingTeaserUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    weddingFilmUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    hasWeddingFilm: true,
  },
  {
    id: 2,
    clientNames: "Priya & Rahul",
    category: "Weddings",
    location: "Udaipur, India",
    coverImage: "https://images.unsplash.com/photo-1743684821666-05b9c5046937?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3ZWRkaW5nJTIwY2VyZW1vbnklMjB0cmFkaXRpb25hbHxlbnwxfHx8fDE3NzM2NDcyMTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    highlights: [
      "https://images.unsplash.com/photo-1743684821666-05b9c5046937?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3ZWRkaW5nJTIwY2VyZW1vbnklMjB0cmFkaXRpb25hbHxlbnwxfHx8fDE3NzM2NDcyMTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1764380747302-db8de46be9b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwcmVjZXB0aW9uJTIwY2VsZWJyYXRpb258ZW58MXx8fHwxNzcyNzAyMzI5fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1613067532743-33c628bc7e1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwdmVudWUlMjBkZWNvcmF0aW9ufGVufDF8fHx8MTc3MjcxODA3M3ww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1761120789207-c08a10afb864?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwd2VkZGluZyUyMHJlY2VwdGlvbiUyMHZlbnVlfGVufDF8fHx8MTc3MzY2MzYzOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1710587384936-b6d796c0eb58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwd2VkZGluZyUyMHBob3RvZ3JhcGh5JTIwcG9ydGZvbGlvfGVufDF8fHx8MTc3MzY2MzE4N3ww&ixlib=rb-4.1.0&q=80&w=1080"
    ],
    weddingTeaserUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    weddingFilmUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    hasWeddingFilm: true,
  },
  {
    id: 3,
    clientNames: "Emma & James",
    category: "Weddings",
    location: "Malibu, California",
    coverImage: "https://images.unsplash.com/photo-1629942878547-cfd0c89b54d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWFjaCUyMHdlZGRpbmclMjBjb3VwbGUlMjBzdW5zZXR8ZW58MXx8fHwxNzczNjYzNjM4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    highlights: [
      "https://images.unsplash.com/photo-1629942878547-cfd0c89b54d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWFjaCUyMHdlZGRpbmclMjBjb3VwbGUlMjBzdW5zZXR8ZW58MXx8fHwxNzczNjYzNjM4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1614566975254-ac5d72b15afc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwcGhvdG9ncmFwaHklMjBjYW5kaWR8ZW58MXx8fHwxNzcyNzE4MDczfDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1686139796338-57acdc0ba68f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaW5lbWF0aWMlMjB3ZWRkaW5nJTIwY291cGxlfGVufDF8fHx8MTc3MjcxODA2OXww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1672640770474-e1d8a28fd0d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VwbGUlMjBsb3ZlJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzcyNzE4MDczfDA&ixlib=rb-4.1.0&q=80&w=1080"
    ],
    weddingTeaserUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    weddingFilmUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    hasWeddingFilm: true,
  },
  {
    id: 4,
    clientNames: "Ava & Lucas",
    category: "Weddings",
    location: "Napa Valley, California",
    coverImage: "https://images.unsplash.com/photo-1773010981850-8ca90569c669?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxydXN0aWMlMjB3ZWRkaW5nJTIwYmFybiUyMGNlbGVicmF0aW9ufGVufDF8fHx8MTc3MzY2MzYzOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    highlights: [
      "https://images.unsplash.com/photo-1773010981850-8ca90569c669?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxydXN0aWMlMjB3ZWRkaW5nJTIwYmFybiUyMGNlbGVicmF0aW9ufGVufDF8fHx8MTc3MzY2MzYzOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1762216444731-802dcf3da009?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYXJkZW4lMjB3ZWRkaW5nJTIwY2VyZW1vbnklMjBvdXRkb29yfGVufDF8fHx8MTc3MzY2MzYzOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1716285275216-0b87ae46c067?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbmdhZ2VtZW50JTIwY291cGxlJTIwc3Vuc2V0fGVufDF8fHx8MTc3MjcxODA3Mnww&ixlib=rb-4.1.0&q=80&w=1080"
    ],
    weddingTeaserUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    weddingFilmUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    hasWeddingFilm: true,
  },
  {
    id: 5,
    clientNames: "Sophia & Liam",
    category: "Pre Wedding",
    location: "Santorini, Greece",
    coverImage: "https://images.unsplash.com/photo-1710587384936-b6d796c0eb58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwd2VkZGluZyUyMHBob3RvZ3JhcGh5JTIwcG9ydGZvbGlvfGVufDF8fHx8MTc3MzY2MzE4N3ww&ixlib=rb-4.1.0&q=80&w=1080",
    highlights: [
      "https://images.unsplash.com/photo-1710587384936-b6d796c0eb58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwd2VkZGluZyUyMHBob3RvZ3JhcGh5JTIwcG9ydGZvbGlvfGVufDF8fHx8MTc3MzY2MzE4N3ww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1716285275216-0b87ae46c067?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbmdhZ2VtZW50JTIwY291cGxlJTIwc3Vuc2V0fGVufDF8fHx8MTc3MjcxODA3Mnww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1672640770474-e1d8a28fd0d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VwbGUlMjBsb3ZlJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzcyNzE4MDczfDA&ixlib=rb-4.1.0&q=80&w=1080"
    ],
    weddingTeaserUrl: null,
    weddingFilmUrl: null,
    hasWeddingFilm: false,
  },
  {
    id: 6,
    clientNames: "Wedding Highlights",
    category: "Cinematic Films",
    location: "Various Locations",
    coverImage: "https://images.unsplash.com/photo-1686139796338-57acdc0ba68f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaW5lbWF0aWMlMjB3ZWRkaW5nJTIwY291cGxlfGVufDF8fHx8MTc3MjcxODA2OXww&ixlib=rb-4.1.0&q=80&w=1080",
    highlights: [
      "https://images.unsplash.com/photo-1686139796338-57acdc0ba68f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaW5lbWF0aWMlMjB3ZWRkaW5nJTIwY291cGxlfGVufDF8fHx8MTc3MjcxODA2OXww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1614566975254-ac5d72b15afc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwcGhvdG9ncmFwaHklMjBjYW5kaWR8ZW58MXx8fHwxNzcyNzE4MDczfDA&ixlib=rb-4.1.0&q=80&w=1080"
    ],
    weddingTeaserUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    weddingFilmUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    hasWeddingFilm: true,
  },
];