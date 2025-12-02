require('dotenv').config();

const config = {
    app: {
        appName: process.env.APP_NAME || 'File Organizer',
        appVersion: process.env.APP_VERSION || '1.0.0',
        port: process.env.PORT || 3000,
        env: process.env.NODE_ENV || 'development'
    }
};

module.exports = config;