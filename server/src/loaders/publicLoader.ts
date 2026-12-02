import * as express from 'express';
import { MicroframeworkLoader, MicroframeworkSettings } from 'microframework-w3tec';
import * as path from 'path';
import favicon from 'serve-favicon';

export const publicLoader: MicroframeworkLoader = (settings: MicroframeworkSettings | undefined) => {
    if (settings) {
        const expressApp = settings.getData('express_app');
        const uploadsDir = path.resolve(process.cwd(), 'uploads');

        expressApp
            // Serve uploaded media securely from server/uploads
            .use('/uploads', (req: express.Request, res: express.Response, next: express.NextFunction) => {
                if (req.method !== 'GET' && req.method !== 'HEAD') {
                    return res.status(405).end();
                }
                const decodedPath = decodeURIComponent(req.path || '');
                const resolvedPath = path.resolve(uploadsDir, '.' + decodedPath);
                if (!resolvedPath.startsWith(uploadsDir + path.sep) && resolvedPath !== uploadsDir) {
                    return res.status(403).end();
                }
                res.setHeader('X-Content-Type-Options', 'nosniff');
                res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
                return next();
            }, express.static(uploadsDir, {
                dotfiles: 'deny',
                index: false,
                maxAge: 31557600000,
            }))

            // Serve static files like images from the public folder
            .use(express.static(path.join(__dirname, '..', 'public'), { maxAge: 31557600000 }))

            // A favicon is a visual cue that client software, like browsers, use to identify a site
            .use(favicon(path.join(__dirname, '..', 'public', 'favicon.ico')));

    }
};
