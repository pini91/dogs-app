# Dogs App

A live demo is available here: [https://dog-apiapp.netlify.app/](https://dog-apiapp.netlify.app/)

A React + TypeScript app to browse dog breeds and view images using the [Dog CEO API](https://dog.ceo/dog-api/).

## Features
- **Breed picker modal** — a centered, blurred-backdrop panel listing all available breeds in a responsive grid
- **Image carousel** — fetches 40 random photos for the selected breed and auto-plays them immediately on mount (2 s interval), with manual prev/next controls
- **Reset button** — appears after selecting a breed; clears the carousel and returns to the hero image without a page refresh
- **Modern dark UI** — gradient background, pill buttons, rounded cards with depth shadows, and smooth CSS animations
- Simple state management with React hooks

## Project Structure
```
public/
src/
  assets/           # Images and static assets
  components/
    DropDown.tsx    # Modal breed picker with blurred overlay
    Carousel.tsx    # Auto-playing Bootstrap carousel
    DogImage.tsx    # Hero image shown before a breed is selected
  App.css           # All custom styles (dark theme, layout, animations)
  App.tsx           # Main app component & state management
  main.tsx          # Entry point
```

## Technologies Used
- React 18
- TypeScript
- Vite
- Bootstrap 5
- Dog CEO API

## API
- [Dog CEO API](https://dog.ceo/dog-api/)

## License
MIT

---
Made with ❤️ by pini91(Brenda Loncaric)

## Screenshots
## Desktop
![Home Page](./src/assets/screenshots/homePage.png)
![Breed Dropdown](./src/assets/screenshots/breed-dropdown.png)
![Carousel Example](./src/assets/screenshots/carousel.png)

## Mobile
![Home Page Mobile](./src/assets/screenshots/homePage-mobile.png)
![Breed Dropdown Mobile](./src/assets/screenshots/breed-dropdown-mobile.png)
![Carousel Example Mobile](./src/assets/screenshots/carousel-mobile.png)