const https = require('https');
const options = {
  hostname: 'api.pullapp.net',
  port: 443,
  path: '/api/v1/polls/potd_history/?page=1',
  method: 'GET',
};
const req = https.request(options, (res) => {
  let data = '';
  res.on('data', (chunk) => { data += chunk; });
  res.on('end', () => {
    const json = JSON.parse(data);
    const results = json.results || [];
    results.forEach(poll => {
        let potdDateObj = new Date(poll.created_at);
        if (poll.potd_date) {
            const parts = poll.potd_date.split('-');
            if (parts.length === 3) {
                const y = parseInt(parts[0], 10);
                const m = parseInt(parts[1], 10) - 1;
                const d = parseInt(parts[2], 10);
                potdDateObj = new Date(y, m, d);
            }
        }
        console.log("ID:", poll.id, "potd_date:", poll.potd_date, "created_at:", poll.created_at, "potdDateObj:", potdDateObj.toISOString(), "Title:", potdDateObj.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }).toUpperCase());
    });
  });
});
req.on('error', (e) => { console.error(e); });
req.end();
