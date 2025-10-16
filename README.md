## Crossmint Challenge — Phase 2

This project implements Phase 2 of the Crossmint Megaverse challenge
.
It automatically builds the goal map by creating all required entities — Polyanets, Soloons, and Comeths — using the public API.

## What's are we doing here?

- Uses /map/{candidateId}/goal to dynamically build the entire map
- Supports creation & deletion of:

1. Polyanets
2. Soloons (colored)
3. Comeths (directional)

## We:

1. Automatically clears all previous entities before building
2. Includes retry & rate-limit handling
3. Do final validation and confirms the created map matches the goal exactly

## Structure
```
src/
├── index.js                 # Entry point
│
├── constants/
│   └── api.js               # Base URL + Candidate ID
│
├── services/
│   ├── polyanetService.js   # /polyanets
│   ├── soloonService.js     # /soloons
│   ├── comethService.js     # /comeths
│   └── mapService.js        # getCurrentMap() / getGoalMap()
│
└── utils/
    ├── mapSyncUtils.js      # Main logic (create/delete/validate)
    └── retryUtils.js        # Retry + sleep helpers
```


## Setup

1. Clone the repo  
   ```
   git clone https://github.com/<yourusername>/crossmint.git
   cd crossmint
   ```

2. Go to phase-2 branch

    ```
    git fetch && git checkout phase-2
    ```

3. Install dependencies

    ```
    npm install
    ```
4. Create a .env file on the root and add your candidate ID

    ```
    CANDIDATE_ID=your-id-here
    BASE_URL=https://challenge.crossmint.io/api
    ```

5. Run the script

    ```
    node src/index.js
    ```


## What happens:

- The script fetches the current map and goal map.

- Deletes all existing Polyanets, Soloons, and Comeths.

- Creates new entities according to the goal map.

- Validates that the final map matches the goal exactly.


## Rate Limit Handling

The script automatically retries on "Too Many Requests" errors with exponential back-off.
You can tweak this in **src/utils/retryUtils.js**:

```
export const withRetry = async (fn, retries = 5, delay = 1000) => { ... }
```