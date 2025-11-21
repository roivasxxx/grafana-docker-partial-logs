const pino = require('pino');

// Create a Pino logger instance
const logger = pino({
  level: 'info',
  formatters: {
    level: (label) => {
      return { level: label };
    },
  },
});

const zeroPad = (num, places) => String(num).padStart(places, '0');

const genString = function (length) {
  return 'len '
    + zeroPad(length, 4) + ':'
    + '1234567890'.repeat(Math.floor(length / 10) - 1)
    + '1234567890'.substring(0, (length % 10));
}

const printLogs = function () {
  logger.info('line 1');
  logger.info('line 2');
  logger.info({ message: genString(16000) }, 'Testing 16000 chars');
  logger.info({ message: genString(16383) }, 'Testing 16383 chars');
  logger.info({ message: genString(16384) }, 'Testing 16384 chars');
  logger.info({ message: genString(16385) }, 'Testing 16385 chars');
  logger.info({ message: genString(16386) }, 'Testing 16386 chars');
  logger.info({ message: genString(18000) }, 'Testing 18000 chars');
  logger.warn({ size: 'large', length: 20000, message: genString(20000) }, 'Testing warning with long message');
  logger.error({ size: 'huge', length: 25000, message: genString(25000) }, 'Testing error with long message');
  logger.info('line fin');
  logger.info({ shortMessage: 'hello', number: 42 }, 'Short structured log');
}

printLogs();
setInterval(printLogs, 60_000);