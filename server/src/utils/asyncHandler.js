// Express 4 does not catch rejected promises on its own.
export default (fn) => (req, res, next) => fn(req, res, next).catch(next);
