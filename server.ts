import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { Resend } from 'resend';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '1mb' }));

  // API Routes
  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      company: 'Malistan Palvelu',
      resendConfigured: Boolean(process.env.RESEND_API_KEY),
    });
  });

  // Contact / Quote Request Form endpoint
  app.post('/api/contact', async (req, res) => {
    try {
      const { nimi, yritys, sahkoposti, puhelinnumero, aihe, viesti } = req.body || {};

      // Server-side validation
      if (!nimi || typeof nimi !== 'string' || !nimi.trim()) {
        return res.status(400).json({ success: false, error: 'Nimi on pakollinen kenttä.' });
      }

      if (!sahkoposti || typeof sahkoposti !== 'string' || !sahkoposti.includes('@')) {
        return res.status(400).json({ success: false, error: 'Anna voimassa oleva sähköpostiosoite.' });
      }

      if (!puhelinnumero || typeof puhelinnumero !== 'string' || !puhelinnumero.trim()) {
        return res.status(400).json({ success: false, error: 'Puhelinnumero on pakollinen kenttä.' });
      }

      if (!viesti || typeof viesti !== 'string' || !viesti.trim()) {
        return res.status(400).json({ success: false, error: 'Viesti on pakollinen kenttä.' });
      }

      const apiKey = process.env.RESEND_API_KEY;

      if (!apiKey || apiKey === 'MY_RESEND_API_KEY') {
        console.warn('RESEND_API_KEY is not configured in server environment.');
        return res.status(503).json({
          success: false,
          error: 'Sähköpostipalvelun API-avainta (RESEND_API_KEY) ei ole määritetty palvelimelle.',
        });
      }

      const resend = new Resend(apiKey);

      const subjectText = aihe && String(aihe).trim() ? String(aihe).trim() : 'Yleinen tarjouspyyntö';
      const cleanCompany = yritys && String(yritys).trim() ? String(yritys).trim() : 'Yksityisasiakas / Ei ilmoitettu';

      const now = new Date();
      const timestampFi = now.toLocaleString('fi-FI', {
        timeZone: 'Europe/Helsinki',
        dateStyle: 'medium',
        timeStyle: 'short',
      });

      const emailHtml = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #1e293b; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden;">
          <div style="background-color: #121417; color: #ffffff; padding: 24px; text-align: center;">
            <h1 style="margin: 0; font-size: 20px; font-weight: bold; letter-spacing: 1px;">MALISTAN PALVELU</h1>
            <p style="margin: 4px 0 0 0; color: #fbbf24; font-size: 13px;">Uusi tarjouspyyntö / yhteydenotto (${escapeHtml(timestampFi)})</p>
          </div>
          
          <div style="padding: 24px; background-color: #ffffff;">
            <h2 style="font-size: 16px; margin-top: 0; color: #0f172a; border-bottom: 2px solid #f3f4f6; padding-bottom: 8px;">Yhteystiedot</h2>
            <table style="width: 100%; font-size: 14px; border-collapse: collapse; margin-bottom: 20px;">
              <tr>
                <td style="padding: 6px 0; font-weight: bold; color: #64748b; width: 120px;">Nimi:</td>
                <td style="padding: 6px 0; font-weight: 600; color: #0f172a;">${escapeHtml(nimi)}</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; font-weight: bold; color: #64748b;">Yritys:</td>
                <td style="padding: 6px 0; color: #0f172a;">${escapeHtml(cleanCompany)}</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; font-weight: bold; color: #64748b;">Sähköposti:</td>
                <td style="padding: 6px 0; color: #0f172a;"><a href="mailto:${escapeHtml(sahkoposti)}" style="color: #2563eb; text-decoration: none;">${escapeHtml(sahkoposti)}</a></td>
              </tr>
              <tr>
                <td style="padding: 6px 0; font-weight: bold; color: #64748b;">Puhelinnumero:</td>
                <td style="padding: 6px 0; color: #0f172a;"><a href="tel:${escapeHtml(puhelinnumero)}" style="color: #2563eb; text-decoration: none;">${escapeHtml(puhelinnumero)}</a></td>
              </tr>
              <tr>
                <td style="padding: 6px 0; font-weight: bold; color: #64748b;">Aihe:</td>
                <td style="padding: 6px 0; font-weight: bold; color: #0f172a;">${escapeHtml(subjectText)}</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; font-weight: bold; color: #64748b;">Aika:</td>
                <td style="padding: 6px 0; color: #64748b; font-size: 13px;">${escapeHtml(timestampFi)}</td>
              </tr>
            </table>

            <h2 style="font-size: 16px; margin-top: 20px; color: #0f172a; border-bottom: 2px solid #f3f4f6; padding-bottom: 8px;">Viesti</h2>
            <div style="background-color: #f8fafc; padding: 16px; border-radius: 6px; font-size: 14px; line-height: 1.6; white-space: pre-wrap; color: #334155; border: 1px solid #e2e8f0;">
              ${escapeHtml(viesti)}
            </div>
          </div>

          <div style="background-color: #f1f5f9; padding: 16px; text-align: center; font-size: 12px; color: #64748b;">
            Tämä viesti lähetettiin Malistan Palvelu -verkkosivuston yhteydenottolomakkeelta.<br>
            Vastaa suoraan tähän sähköpostiin ottaaksesi yhteyttä asiakkaaseen (${escapeHtml(sahkoposti)}).
          </div>
        </div>
      `;

      // Send email via Resend to malistanpalvelu@gmail.com
      const primarySender = process.env.RESEND_FROM_EMAIL || 'Malistan Palvelu <noreply@malistanpalvelu.fi>';
      const fallbackSender = 'Malistan Palvelu <onboarding@resend.dev>';
      
      let sendResult = await resend.emails.send({
        from: primarySender,
        to: ['malistanpalvelu@gmail.com'],
        replyTo: sahkoposti,
        subject: `Uusi tarjouspyyntö / yhteydenotto – Malistan Palvelu: ${subjectText}`,
        html: emailHtml,
      });

      // If primary sender failed (e.g. unverified domain validation_error 403), fallback to onboarding@resend.dev
      if (sendResult.error && primarySender !== fallbackSender) {
        console.warn('Primary Resend sender failed:', sendResult.error.message, 'Retrying with fallback sender:', fallbackSender);
        sendResult = await resend.emails.send({
          from: fallbackSender,
          to: ['malistanpalvelu@gmail.com'],
          replyTo: sahkoposti,
          subject: `Uusi tarjouspyyntö / yhteydenotto – Malistan Palvelu: ${subjectText}`,
          html: emailHtml,
        });
      }

      if (sendResult.error) {
        console.error('Resend API Error:', sendResult.error);
        return res.status(500).json({
          success: false,
          error: `Sähköpostipalvelun virhe: ${sendResult.error.message || 'Lähetys epäonnistui'}`,
        });
      }

      return res.status(200).json({
        success: true,
        message: 'Kiitos tarjouspyynnöstä! Viestisi on vastaanotettu. Olemme sinuun yhteydessä mahdollisimman pian.',
        id: sendResult.data?.id,
      });
    } catch (err: any) {
      console.error('Server contact form exception:', err);
      return res.status(500).json({
        success: false,
        error: err?.message || 'Palvelinvirhe viestin käsittelyssä. Yritä uudelleen myöhemmin.',
      });
    }
  });

  // Vite middleware for dev / static for prod
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Malistan Palvelu Server listening on http://0.0.0.0:${PORT}`);
  });
}

function escapeHtml(str: string): string {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

startServer();
