import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";

import { findOneUser, newUser } from "../models/userModel.mjs"
import { jwt_Secret } from "../config/config.mjs";


export const signUp = async (req, res) => {
    try {
        const { email, password, userName } = req.body;

        const existingUser = await findOneUser(email);
        if (existingUser) {
            return res.status(409).json({
                ok: false,
                msg: 'El email ya está registrado'
            });
        }

        const salt = await bcryptjs.genSalt(12);
        const hashedPassword = await bcryptjs.hash(password, salt);

        const userNew = await newUser({
            email,
            password: hashedPassword,
            userName
        });

        const token = jwt.sign(
            { id: userNew.id || userNew._id, email: userNew.email },
            jwt_Secret,
            { expiresIn: "1h" }
        );

        return res.status(201).json({
            ok: true,
            token
        });

    } catch (error) {
        console.error('Error en signUp:', error);
        return res.status(500).json({
            ok: false,
            msg: 'Error interno del servidor'
        });
    }
};

export const signIn = async (req, res) => {

    try {
        const { email, password } = req?.body

        const existingUser = await findOneUser(email)

        if (!existingUser) {
            return res
                .status(401)
                .json({
                    ok: false, msg: "Credenciales inválidas"
                })
        }
        const hasdcompared = await bcryptjs.compare(password, existingUser.password)

        if (!hasdcompared) {
            return res.
                status(400)
                .json({ ok: false, msg: 'Credenciales invalidas' })
        }
        const token = jwt.sign({ email: existingUser.email }, jwt_Secret, { expiresIn: "1h" })
        return res.status(200).json({
            ok: true,
            token: token
        });

    } catch (error) {

        console.error(error)

        return res.status(500).json({
            ok: false,
            msg: 'Error server'
        })
    }


}

export const profile = async (req, res) => {

    try {

        const user = await findOneUser(req?.email)

        return res
            .status(200)
            .json({
                ok: false,
                msg: "Usuario logeado correctamente",
                token: { email: user.email, user: user.username }
            })
    } catch (error) {
        console.error(error)

        return res.status(500).json({
            ok: false,
            msg: 'Error server'
        })
    }

}