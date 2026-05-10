require('dotenv').config();

const express = require('express');
const app = express();

const sequelize = require('./src/config/sequelize');
require('./src/models'); // charge les associations Sequelize

const postsRoutes = require('./src/routes/posts');
const usersRoutes = require('./src/routes/users');

app.use(express.json());

app.use(postsRoutes);
app.use(usersRoutes);

app.use((err, req, res, next) => {
    console.error(err);

    if (err.name === 'SequelizeForeignKeyConstraintError') {
        return res.status(400).json({
            erreur: 'userId invalide : utilisateur inexistant'
        });
    }

    if (err.name === 'SequelizeUniqueConstraintError') {
        return res.status(400).json({
            erreur: 'Email déjà utilisé'
        });
    }

    res.status(500).json({ erreur: 'Erreur serveur' });
});

sequelize.sync({ alter: false }).then(() => {
    console.log('Schéma de base de données synchronisé');
    app.listen(3000, () => {
        console.log('Serveur démarré sur http://localhost:3000');
    });
}).catch((err) => {
    console.error('Erreur lors de la synchronisation du schéma:', err.message);
    process.exit(1);
});