import { decodeHTML } from 'entities';
import helmet from 'helmet';
import sanitizeHtml from 'sanitize-html';
import { HttpError } from '../lr07-api/http.js';

export const securityHeaders = helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      imgSrc: ["'self'"],
      connectSrc: ["'self'"],
      frameAncestors: ["'none'"],
      objectSrc: ["'none'"],
      upgradeInsecureRequests: null,
    },
  },
  xFrameOptions: { action: 'deny' },
});

function cleanText(value, maxLength) {
  if (typeof value !== 'string' || value.length > maxLength) {
    throw new HttpError(400, 'Проверьте тип и длину полей.');
  }
  return decodeHTML(sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} })).trim();
}

export function acceptContact(request, response) {
  const body = request.body ?? {};
  const name = cleanText(body.name, 100);
  const email = cleanText(body.email, 254);
  const message = cleanText(body.message, 2000);
  if (!name || !message || !/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(email)) {
    throw new HttpError(400, 'Заполните имя, email и сообщение.');
  }
  response.set('Cache-Control', 'no-store');
  response.status(202).json({ receipt: { name, message } });
}
