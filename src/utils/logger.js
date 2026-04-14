import pc from 'picocolors';

function print(prefix, color, message) {
  console.log(`${color(prefix)} ${message}`);
}

export const logger = {
  info(message) {
    print('INFO', pc.cyan, message);
  },
  success(message) {
    print('DONE', pc.green, message);
  },
  warn(message) {
    print('WARN', pc.yellow, message);
  },
  error(message) {
    print('FAIL', pc.red, message);
  },
};
