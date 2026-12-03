// Deliberately vulnerable test file (PI-2432): CodeQL should flag command injection.
const express = require('express');
const { exec } = require('child_process');

const app = express();

app.get('/run', (req, res) => {
  exec(req.query.cmd, (err, stdout) => {
    if (err) {
      res.status(500).send('failed');
      return;
    }
    res.send(stdout);
  });
});

app.listen(3000);
