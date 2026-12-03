import jwt from 'jsonwebtoken'

import { jwt_Secret } from '../config/config.mjs';

export const verityToken = (req, res, next) => {



    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({
            ok: false,
            msg: 'Usuario no permitido '
        });
    }

    const token = authHeader.split(" ")[1]

    try {
        const { email } = jwt.verify(token, jwt_Secret)
        req.email = email
        next();

    } catch (error) {

    }

};