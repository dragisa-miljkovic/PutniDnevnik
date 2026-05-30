const fs = require('fs');
const path = require('path');

function logger(req, res, next) {
  const line = `${new Date().toISOString()} ${req.method} ${req.originalUrl}\n`;
  const logPath = path.join(__dirname, '..', 'logs', 'zahtevi.log');

  fs.appendFile(logPath, line, (error) => {
    if (error) {
      console.error('Greska pri upisu loga:', error.message);
    }
  });

  next();
}

module.exports = logger;
