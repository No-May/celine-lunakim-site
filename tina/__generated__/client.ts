import { createClient } from "tinacms/dist/client";
import { queries } from "./types.js";
export const client = createClient({ cacheDir: "/workspace/tina/__generated__/.cache/1798195912055", url: "http://localhost:4001/graphql", token: "", queries,  });
export default client;
  