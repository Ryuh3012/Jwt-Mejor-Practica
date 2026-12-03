import { Pool } from "pg";

import { dataBaseUrl } from "../config/config.mjs";


export const db = new Pool({
    allowExitOnIdle: true,
    connectionString: dataBaseUrl

})

try {

    await db.query('select now()')
    console.log('Database connectd')

} catch (error) {
    console.log(error)
}