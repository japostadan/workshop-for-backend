import { createConfiguredApp } from "./create-configured-app.js";

const app = await createConfiguredApp([
  {
    quote: "Either write something worth reading or do something worth writing.",
    author: "Benjamin Franklin",
  },
  {
    quote: "I should have been more kind.",
    author: "Clive James",
  },
]);

const port = process.env.PORT || 3001;
app.listen(port, () => {
  console.error(`Quote server listening on port ${port}`);
});
