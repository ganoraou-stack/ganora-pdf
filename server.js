const express = require('express');
const puppeteer = require('puppeteer');

const app = express();

app.use(express.json({ limit: '20mb' }));

app.get('/', (req, res) => {
  res.send('GANORA PDF SERVER');
});

app.post('/pdf', async (req, res) => {

  const html = req.body.html;

  const browser = await puppeteer.launch({
    headless: true,
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox'
    ]
  });

  const page = await browser.newPage();

  await page.setContent(html, {
    waitUntil: 'networkidle0'
  });

  const pdf = await page.pdf({
    format: 'A4',
    printBackground: true,
    margin: {
      top: '10mm',
      right: '10mm',
      bottom: '10mm',
      left: '10mm'
    }
  });

  await browser.close();

  res.set({
    'Content-Type': 'application/pdf'
  });

  res.send(pdf);

});

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log('GANORA PDF server started');
});
