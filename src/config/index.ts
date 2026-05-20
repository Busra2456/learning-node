import * as dotenv from "dotenv"
import * as path from "path";


dotenv.config({ path: path.resolve(process.cwd(), ".env") });

const config = {
  port: Number(process.env.PORT),
};

export default config;