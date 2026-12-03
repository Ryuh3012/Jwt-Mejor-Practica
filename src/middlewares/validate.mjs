export const validateBoby = (schema) => {

    return (req, res, next) => {

        const { error, value } = schema.validate(req?.body, {
            abortEarly: false,
            stripUnknown: true
        })

        if (error) {
            const errorMessages = error.details.map(detail => detail.message)

            return res.status(401).json({

                ok: false,
                msg: 'Errores de validacion',
                errors: errorMessages

            })
        }

        req.body = value
        next()

    }

}