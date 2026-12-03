import { Router } from "express";

import { profile, signIn, signUp } from "../controllers/userController.mjs";


import { verityToken } from "../middlewares/jwtMiddlware.mjs";
import { validateBoby } from "../middlewares/validate.mjs";

import { signInSchema, signUpSchema } from "../schema/authSchema.mjs";


const router = Router()

router.post('/signUp', validateBoby(signUpSchema), signUp)
router.post('/signIn', validateBoby(signInSchema), signIn)

router.get('/profile', verityToken, profile)

export default router