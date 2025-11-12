# Material UI Query Builder

A powerful and customizable React query builder component built with Material UI. This component allows users to create complex queries with a user-friendly interface.

## Table of Contents

- [Features](#features)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
- [Usage](#usage)
- [Available Scripts](#available-scripts)
- [Project Structure](#project-structure)
- [Testing](#testing)
- [Performance](#performance)
- [Technologies](#technologies)

## Features

- **Intuitive UI**: A user-friendly interface for building complex queries.
- **Customizable**: Easily extendable with custom components and operators.
- **Material UI**: Built with Material UI for a modern and responsive design.
- **SQL Generation**: Automatically generates SQL queries from the builder.
- **Performance**: Optimized for performance with large datasets.

## Getting Started

### Prerequisites

- Node.js (v14 or later)
- npm (v6 or later)

### Installation

1. Clone the repository.
2. Navigate to the project directory:
   ```bash
   cd material-ui-query-builder
   ```
3. Install the dependencies:
   ```bash
   npm install
   ```

## Usage

To use the `QueryBuilder` component, import it into your React application and provide it with a schema.

```jsx
import React from 'react';
import QueryBuilder from './src/components/QueryBuilder';
import { mockSchema } from './src/lib/constants/schema';

const App = () => {
  return (
    <div>
      <h1>My Query Builder</h1>
      <QueryBuilder schema={mockSchema} />
    </div>
  );
};

export default App;
```

## Available Scripts

- `npm start`: Runs the app in development mode.
- `npm run build`: Builds the app for production.
- `npm test`: Runs the test suite.
- `npm run test:watch`: Runs the tests in watch mode.
- `npm run test:coverage`: Generates a test coverage report.
- `npm run test:benchmark`: Runs the performance benchmarks.

## Project Structure

```
src/
├── lib/
│   ├── constants/      # All constants (config, schema, fields, operators)
│   ├── utils/          # Utility functions (SQL, date, hierarchy helpers)
│   └── hooks/          # Custom React hooks
├── components/
│   ├── Inputs/         # Value input components (Material UI)
│   ├── Dropdowns/      # Dropdown components (Material UI)
│   └── QueryBuilder/   # Main QueryBuilder component
├── App.js              # Main app entry
├── index.js            # React entry point
└── theme.js            # Material UI theme configuration
```

## Testing

To run the tests, use the following command:

```bash
npm test
```

## Performance

The project includes a suite of performance benchmarks to ensure the application is running smoothly.

- **SQL Generation**: 0.01-0.24ms
- **Large Dataset Operations**: 0.17-0.94ms
- **User Workflows**: 0.34-0.74ms

To run the benchmarks, use the following command:

```bash
npm run test:benchmark
```

## Technologies

- React 18.2
- Material UI 5.15
- Emotion (CSS-in-JS)
- Webpack & Babel
- Jest & React Testing Library
