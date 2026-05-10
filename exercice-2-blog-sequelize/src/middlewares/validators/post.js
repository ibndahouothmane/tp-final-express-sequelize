const { body } = require('express-validator');

const validerPost = [
    body('titre')
        .notEmpty().withMessage('Titre requis')
        .isLength({ min: 5 }).withMessage('Min 5 caractères'),

    body('contenu')
        .notEmpty().withMessage('Contenu requis')
        .isLength({ min: 10 }).withMessage('Min 10 caractères'),

    body('user_id')
        .notEmpty().withMessage('user_id requis')
        .isInt({ min: 1 }).withMessage('user_id invalide'),

    body('publie')
        .optional()
        .isBoolean().withMessage('publie doit être un booléen')
];

module.exports = { validerPost };