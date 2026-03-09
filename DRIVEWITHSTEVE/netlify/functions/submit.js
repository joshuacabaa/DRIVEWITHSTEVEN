exports.handler = async function(event) {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS'
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, headers, body: 'Method Not Allowed' };
  }

  const GHL_WEBHOOK = 'https://services.leadconnectorhq.com/hooks/1Mbranqs3dF2QDPSX0e2/webhook-trigger/f3a88ec2-612c-4f05-b044-05767e404faf';
  const TEST_WEBHOOK = 'https://webhook.site/2f202a18-3bee-421a-9996-c68f326d07f2';

  try {
    const payload = JSON.parse(event.body);
    const results = {};

    // Fire to webhook.site for testing
    try {
      const testRes = await fetch(TEST_WEBHOOK, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      results.webhookSite = testRes.status;
    } catch(e) {
      results.webhookSiteError = e.message;
    }

    // Fire to GHL
    try {
      const ghlRes = await fetch(GHL_WEBHOOK, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      results.ghl = ghlRes.status;
    } catch(e) {
      results.ghlError = e.message;
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ success: true, results })
    };

  } catch (err) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ success: false, error: err.message })
    };
  }
};
