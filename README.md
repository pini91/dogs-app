# Dogs App

A live demo is available here: [https://dog-apiapp.netlify.app/](https://dog-apiapp.netlify.app/)

A simple React + TypeScript app to browse dog breeds and view images using the [Dog CEO API](https://dog.ceo/dog-api/).

## Features
- Browse a list of dog breeds in a Bootstrap dropdown
- Click a breed to fetch and display an automatic and manual carousel of images for that breed
- Responsive design using Bootstrap
- Simple state management with React hooks

## Getting Started

### Prerequisites
- Node.js (v16 or newer recommended)
- npm

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/pini91/dogs-app.git
   cd dogs-app
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:5173](http://localhost:5173) in your browser.

## Project Structure
```
public/
  index.html
src/
  assets/         # Images and static assets
  components/     # React components (DropDown, Carousel, DogImage)
  App.tsx         # Main app component
  main.tsx        # Entry point
```

## Technologies Used
- React
- TypeScript
- Vite
- Bootstrap

## API
- [Dog CEO API](https://dog.ceo/dog-api/)

## License
MIT

---
Made with ❤️ by pini91(Brenda Loncaric)

## Screenshots

Add screenshots of your app here:

![Home Page](./src/assets/screenshots/Screenshot1.png)
![Breed Dropdown](./src/assets/screenshots/Screenshot2.png)
![Carousel Example](./src/assets/screenshots/Screenshot3.png)
