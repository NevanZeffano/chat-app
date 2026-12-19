
const corsOptions = {
  origin: (origin, callback) => {
    const defaultOrigins = [
      'http://localhost:5173',
      'http://127.0.0.1:5173',
    ];

    const configuredOrigins = (
      process.env.CORS_ORIGINS || ''
    )
      .split(',')
      .map((url) => url.trim())
      .filter(Boolean);

    const allowedOrigins = [
      ...defaultOrigins,
      ...configuredOrigins,
    ];

    // Izinkan request tanpa Origin, misalnya health check.
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    return callback(new Error('Origin tidak diizinkan oleh CORS'));
  },
};

module.exports = corsOptions;
