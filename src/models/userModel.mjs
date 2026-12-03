import { text } from "express";
import { db } from "../db/connectdb.mjs";

export const newUser = async ({ email, password, userName }) => {

    const query = {
        text: `insert into users (email, password, userName)
        values($1,$2,$3)
        RETURNING email`,
        values: [email, password, userName]

    }

    const { rows } = await db.query(query)

    return rows[0]

}

export const findOneUser = async (email) => {

    const query = {

        text: 'select email, password, userName from users where email= $1 ',
        values: [email]
    }

    const { rows } = await db.query(query)
    return rows[0]
}
