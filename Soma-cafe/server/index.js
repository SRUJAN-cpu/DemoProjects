// server/index.js
const express = require('express');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
const twilio = require('twilio');
const https = require('https');

dotenv.config();

const {
  TWILIO_ACCOUNT_SID,
  TWILIO_AUTH_TOKEN,
  TWILIO_WHATSAPP_FROM, // e.g. "whatsapp:+14155238886" (Twilio sandbox)
  OWNER_WHATSAPP // e.g. "whatsapp:+919876543210"
} = process.env;

const ZAPIER_WEBHOOK_URL = process.env.ZAPIER_WEBHOOK_URL;

if (!TWILIO_ACCOUNT_SID || !TWILIO_AUTH_TOKEN || !TWILIO_WHATSAPP_FROM || !OWNER_WHATSAPP) {
  console.warn('Missing Twilio env vars. See README or set TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_WHATSAPP_FROM, OWNER_WHATSAPP');
}

const client = twilio(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN);
const app = express();
app.use(bodyParser.json());

// Simple in-memory store (replace with DB if needed)
const reservations = [];

app.post('/api/reservations', async (req, res) => {
  try {
    const data = req.body;
    console.log('Received reservation request:', data);
    // Basic validation
    if (!data.name || !data.phone || !data.date || !data.time) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Persist (in-memory)
    const id = Date.now().toString();
    const record = { id, ...data, createdAt: new Date().toISOString() };
    reservations.push(record);

    // Send to Zapier webhook (server-side) if configured. Fire-and-forget but log result.
    let zapResult = null;
    if (ZAPIER_WEBHOOK_URL) {
      try {
        zapResult = await new Promise((resolve, reject) => {
          try {
            const urlObj = new URL(ZAPIER_WEBHOOK_URL);
            const postData = JSON.stringify(record);
            const options = {
              hostname: urlObj.hostname,
              path: urlObj.pathname + urlObj.search,
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(postData)
              }
            };

            const zapReq = https.request(options, (zapRes) => {
              let body = '';
              zapRes.on('data', (chunk) => (body += chunk));
              zapRes.on('end', () => resolve({ statusCode: zapRes.statusCode, body }));
            });

            zapReq.on('error', (err) => reject(err));
            zapReq.write(postData);
            zapReq.end();
          } catch (e) {
            reject(e);
          }
        });
        console.log('Zapier webhook sent', zapResult && zapResult.statusCode);
      } catch (err) {
        console.error('Zapier webhook failed', err);
      }
    } else {
      console.log('ZAPIER_WEBHOOK_URL not set, skipping Zapier call');
    }

    // Build message
    const msg = `
New reservation #${id}
Name: ${data.name}
Phone: ${data.phone}
Date: ${data.date} ${data.time}
Guests: ${data.guests || '1'}
Seating: ${data.seating || 'N/A'}
Occasion: ${data.occasion || 'N/A'}
Notes: ${data.requests || '-'}
`;

    // Twilio send disabled temporarily — focus on Zapier delivery.
    // Keep twilioResult null so API response stays stable during development.
    let twilioResult = null;
    /*
    // If you want to re-enable Twilio later, uncomment this block and ensure credentials are set in .env
    if (TWILIO_ACCOUNT_SID && TWILIO_AUTH_TOKEN && TWILIO_WHATSAPP_FROM && OWNER_WHATSAPP) {
      try {
        twilioResult = await client.messages.create({
          from: TWILIO_WHATSAPP_FROM,
          to: OWNER_WHATSAPP,
          body: msg,
        });
        console.log('Twilio send ok', twilioResult && twilioResult.sid);
      } catch (twErr) {
        console.error('Twilio send failed', twErr);
      }
    } else {
      console.log('Twilio not configured, skipping send. Message would be:\n', msg);
    }
    */

  return res.status(201).json({ ok: true, id, zap: zapResult, twilio: twilioResult && { sid: twilioResult.sid } });
  } catch (err) {
    console.error('Failed to create reservation:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// Basic route to inspect reservations (for development)
app.get('/api/reservations', (req, res) => res.json(reservations));

const port = process.env.PORT || 3001;
app.listen(port, () => console.log(`Reservation server started on http://localhost:${port}`));