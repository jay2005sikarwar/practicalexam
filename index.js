const http = require('http');
const fs = require('fs');
const os = require('os');

http.createServer(function(req, res) {

  if (req.url === '/updateUser') {
    fs.appendFileSync('visitors.txt', new Date() + '\n');
    res.end('User added');
  }

  else if (req.url === '/saveLog') {
    let data = fs.readFileSync('visitors.txt', 'utf8');
    res.end(data);
  }

  else if (req.url === '/backup') {
    fs.copyFileSync('visitors.txt', 'backup.txt');
    res.end('Backup done');
  }

  else if (req.url === '/clearLog') {
    fs.writeFileSync('visitors.txt', '');
    res.end('Log cleared');
  }

  else if (req.url === '/serverInfo') {
    let info = {
      platform: os.platform(),
      cpu: os.cpus().length
    };
    res.end(JSON.stringify(info));
  }

  else {
    res.end('Home page');
  }

}).listen(3000);

// console.log('Server running on port 3000');
console.log(`Server running at http://localhost:${3000}`);
