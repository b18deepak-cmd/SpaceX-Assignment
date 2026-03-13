SpaceX Launch Dashboard

## Tech Stack

- **React 19.2.4** - UI framework
- **React DOM 19.2.4** - DOM rendering
- **TypeScript 5.9.x** - Static typing
- **Vite 8.x** - Development server & bundler
- **React Router DOM 7.13.1** - Client-side routing

## Packages & Version details

- **@mui/material 7.3.9** - Material UI components
- **@mui/icons-material 7.3.9** - Material icons
- **@emotion/react 11.14.0** - CSS-in-JS styling
- **@emotion/styled 11.14.1** - Styled components support
- **Jest 30.3.0** - Testing framework
- **ts-jest 29.4.6** - TypeScript support for Jest
- **@testing-library/react 16.3.2** - React component testing
- **@testing-library/jest-dom 6.9.1** - Custom DOM matchers
- **jest-environment-jsdom 30.3.0** - Browser environment for tests

## Development Tools

ESLint 9.39.4 Code linting
Prettier 3.8.1 Code formatting
identity-obj-proxy 3.0.0 CSS mocking for tests

## code setup

- use **git clone https://github.com/b18deepak-cmd/SpaceX-Assignment** to clone the code from Repository
- then **cd rabobank-assignment** and give **npm install** - it will download all the required packages for running the application
- use **npm run dev** to run the application once the server is started you will see http://localhost:5173/ means server running succesfully
- launch **http://localhost:5173/** in browser

## API details

- I have used **fetch** Web API for API calls
- Landing page uses **https://api.spacexdata.com/v5/launches** api which will give the list of rockets with its name , mission status, image , description
- launch details page will call **https://api.spacexdata.com/v5/launches/5eb87cd9ffd86e000604b32a** with launch id will give the respective launch id related name ,description , time and images

## Features

### 1. Launch List

- Displays a list of SpaceX launches.
- Each launch card shows:
  - Mission name
  - Launch date
  - Mission patch image (if available).

### 2. Launch Details

- Clicking a launch navigates to a detailed view.
- Detailed information includes:
  - Mission description
  - Launch date

### 3. Search Functionality

- Users can search launches by mission name.

### 4. Favorites

- Users can mark launches as **favorites** using the heart icon.
- Favorite launches are stored locally in **LocalStorage**.
- Favorites remain saved even after refreshing the page.

### 5. Responsive UI

- Built using **Material UI** components.
- Works across desktop and smaller screen sizes.

### 6. Routing

- Implemented using **React Router**.
- Navigation between:
  - Launch list page
  - Launch detail page.

## custom Hooks

- created custom Hooks for favorite and fetch functionality
- src/hooks/useFavorites.ts
- src/hooks/useSpaceLaunchList.ts

## Commands to check prettier & ES LINT

- **npm run format** - prettier command
- **npm run lint** - eslint check

## Commands to run unit test cases

- eg **npm test src/Components/LaunchCard/LaunchCard.test.tsx** - to test a single file
- **npm run test** - will run test coverage for overall files
- **npm run coverage** - it will generate covarge folder with covarge % for each files
