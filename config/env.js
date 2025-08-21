import { config} from "dotenv";

config({ path: ".env.local"});

export const { DB_URI, PORT } = process.env;