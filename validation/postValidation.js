import joi from 'joi';

export const validatePost = (data) => {
            const schema = joi.object({

                        //validate that the user id string is a 24 character hex mongoDB ID
                        user: joi.string().hex().length(24).required(),
                        title: joi.string().allow('', null).optional(),
                        body: joi.string().allow('', null).optional(),
                        image: joi.string().uri().allow('', null).optional()
            });
            return schema.validate(data, { abortEarly: false });
};