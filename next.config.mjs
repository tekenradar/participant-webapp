import createNextIntlPlugin from 'next-intl/plugin';

// Next.js 16 loads this file in a process that doesn't get the `dev` argument.
const isDev = process.env.NODE_ENV === 'development'
const isBuild = process.argv.indexOf('build') !== -1
if (!process.env.VELITE_STARTED && (isDev || isBuild)) {
  process.env.VELITE_STARTED = '1'
  const { build } = await import('velite')
  await build({ watch: isDev, clean: !isDev })
}

const withNextIntl = createNextIntlPlugin();

// Hosts other than localhost that may load `next dev`'s scripts and hot reload, comma-separated
// (for example a remote test machine's name). Only used by the dev server.
const allowedDevOrigins = (process.env.ALLOWED_DEV_ORIGINS || '').split(',').map((host) => host.trim()).filter(Boolean);

/** @type {import('next').NextConfig} */
const nextConfig = {
    allowedDevOrigins,
    async headers() {
        return [
            {
                source: '/(.*?)',
                headers: [
                    {
                        key: 'X-Frame-Options',
                        value: process.env.HEADER_X_FRAME_OPTIONS || 'SAMEORIGIN',
                    },
                    {
                        key: 'Permissions-Policy',
                        value: process.env.HEADER_PERMISSIONS_POLICY || 'camera=(), microphone=(), geolocation=()',
                    },
                    {
                        key: 'X-Content-Type-Options',
                        value: 'nosniff',
                    },
                    {
                        key: 'Referrer-Policy',
                        value: 'origin-when-cross-origin',
                    },
                ],
            },
        ]
    },
};

export default withNextIntl(nextConfig);
