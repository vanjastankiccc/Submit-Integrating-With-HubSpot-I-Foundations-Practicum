require('dotenv').config();
const express = require('express');
const axios = require('axios');
const app = express();

app.set('view engine', 'pug');
app.set('views', './views');
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const HUBSPOT_API_BASE = 'https://api.hubapi.com';
const ACCESS_TOKEN = process.env.PRIVATE_APP_ACCESS_TOKEN;

// Replace with your custom object type ID (e.g., "2-12345678")
const CUSTOM_OBJ_TYPE = process.env.CUSTOM_OBJECT_TYPE || '2-XXXXXXXX';

// Custom properties to retrieve (update these to match your custom object's properties)
const CUSTOM_PROPERTIES = ['name', 'bio', 'status'];

// ─── Route 1: Homepage ───────────────────────────────────────────────────────
app.get('/', async (req, res) => {
  try {
    const response = await axios.get(
      `${HUBSPOT_API_BASE}/crm/v3/objects/${CUSTOM_OBJ_TYPE}`,
      {
        params: {
          properties: CUSTOM_PROPERTIES.join(','),
          limit: 100,
        },
        headers: {
          Authorization: `Bearer ${ACCESS_TOKEN}`,
          'Content-Type': 'application/json',
        },
      }
    );

    const records = response.data.results;
    res.render('homepage', {
      title: 'Custom Object Records | Integrating With HubSpot I Practicum',
      records,
      properties: CUSTOM_PROPERTIES,
    });
  } catch (error) {
    console.error('Error fetching records:', error.response?.data || error.message);
    res.status(500).send('Error fetching records from HubSpot.');
  }
});

// ─── Route 2: GET /update-cobj — Show the form ───────────────────────────────
app.get('/update-cobj', (req, res) => {
  res.render('updates', {
    title: 'Update Custom Object Form | Integrating With HubSpot I Practicum',
  });
});

// ─── Route 3: POST /update-cobj — Create a new CRM record ───────────────────
app.post('/update-cobj', async (req, res) => {
  const { name, bio, status } = req.body;

  try {
    await axios.post(
      `${HUBSPOT_API_BASE}/crm/v3/objects/${CUSTOM_OBJ_TYPE}`,
      {
        properties: {
          name,
          bio,
          status,
        },
      },
      {
        headers: {
          Authorization: `Bearer ${ACCESS_TOKEN}`,
          'Content-Type': 'application/json',
        },
      }
    );

    res.redirect('/');
  } catch (error) {
    console.error('Error creating record:', error.response?.data || error.message);
    res.status(500).send('Error creating record in HubSpot.');
  }
});

// ─── Start server ─────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
