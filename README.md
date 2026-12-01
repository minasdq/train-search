# Train search

## Run

Copy the API address from `.env.example` into `.env` (`NEXT_PUBLIC_TRAIN_API_URL`).

```bash
pnpm install
pnpm dev
```

Then open [http://localhost:3000](http://localhost:3000). Dates are fixed and are sent to the API as `YYYY-MM-DD`.

## How results are built

The response is not shown line by line. From each train, only `sellType = 1` is kept, and from that only a class with `capacity > 0`; each class is one row. The name comes from `providerName`. The “from 12 onward” filter and price sorting run on that same array and do not send a new request. 12:00 is included in the filter.

## Search state

Origin, destination, date, and the result phase live in `useTrainSearch` so the form and the results share one state: `not searched yet`, `loading`, `results`, `empty`, `error`. The fetch and the cancel-on-new-search logic stay with that state, out of the page. Filtering and sorting are separate and stay inside the results list. If a new search starts while a previous one is still loading, the earlier request is cancelled and only the latest response updates the page. The form blocks the same origin and destination.
