# Frontend Interview Tasks

## Caveats
- All custom functions or methods are typed
- Explain your thought process in each step
- You are allowed to look stuff up
- You are not allowed to use AI

## Part 1 - Data Fetching (apps/data/page.tsx)
1. Extend `useData` to accept a URL
2. Fetch the data from `data.json` in the public folder
3. Show a successful response
4. Show an error response
5. Show loading text while fetching the data

## Part 2: Display
1. Using [Emotion.js](https://emotion.sh), add an `@emotion/styled` styled loading component and use it for the loading state of the data fetching
2. Display the data in a styled list or table (explain your choice of HTML component)
3. Add a re-usable styled button component

## Part 3: Interaction
1. Use the button component to implement a button that will re-fetch the data when clicked
2. Use the button component to implement a button that will create an error while fetching the data
3. When the error occurs, give feedback to the user about the error

## Part 4: Extended Interaction (choose Option A or B)

### Option A: Filter/Search
1. Add a text input that filters the displayed listing rows by city, type, or title
2. Debounce the filter mechanism so it doesn't re-filter on every keystroke
3. Consider whether memoization is appropriate and explain your reasoning
4. Handle the empty state (no results match the query)

### Option B: Optimistic UI
1. Add a button on each listing row to toggle its `available` status
2. Update the UI immediately when clicked (optimistic update)
3. Simulate a delayed failed server response for a specific listing (e.g. id 3 always fails)
4. Roll back the state and show an error when the request fails

## Part 5: Fibonacci Algorithm
1. Extend `useFibonacci` to return the correct fibonacci number
2. Improve `useFibonacci` to use a cache (using methods provided by React)
3. Add an input field (type number) to request a fibonacci number
4. Limit the input to 0–50 (native API)
5. Display the result for the requested fibonacci number