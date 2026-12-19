
const developmentOrigins = [
  'http://localhost:5173',
  'http://127.0.0.1:5173',
];

const configuredOrigins = (process.env.CORS_ORIGINS || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

if (process.env.NODE_ENV === 'production' && configuredOrigins.length === 0) {
  throw new Error('CORS_ORIGINS must be configured in production');
}

if (configuredOrigins.includes('*')) {
  throw new Error('CORS_ORIGINS must not contain a wildcard origin');
}

for (const origin of configuredOrigins) {
  let parsedOrigin;
  try {
    parsedOrigin = new URL(origin);
  } catch {
    throw new Error(`Invalid origin in CORS_ORIGINS: ${origin}`);
  }
  if (
    !['http:', 'https:'].includes(parsedOrigin.protocol) ||
    parsedOrigin.origin !== origin
  ) {
    throw new Error(`CORS_ORIGINS entries must be origins without paths: ${origin}`);
  }
}

const allowedOrigins = new Set([
  ...(process.env.NODE_ENV === 'production' ? [] : developmentOrigins),
  ...configuredOrigins,
]);

function isOriginAllowed(origin) {
  return !origin || allowedOrigins.has(origin);
}

const corsOptions = {
  origin: (origin, callback) => {
    if (isOriginAllowed(origin)) return callback(null, true);

    const error = new Error('Origin is not allowed by CORS');
    error.status = 403;
    return callback(error);
  },
  credentials: false,
};

module.exports = { corsOptions, isOriginAllowed };
