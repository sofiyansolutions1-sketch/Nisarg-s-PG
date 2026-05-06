const https = require('https');

const urls = [
  'BZz5TPa',
  'BZzK4ft',
  'BZzfZ3F',
  'BZz0Gi7',
  'BZzSixI',
  'BZzgLas',
  'BZIq81S',
  'BZIROfs',
  'BZzZPPR',
  'BZI0GEP',
  'BZIlAOv'
];

function checkStatus(id, ext) {
  return new Promise((resolve) => {
    https.request({
      method: 'HEAD',
      host: 'iili.io',
      path: '/' + id + ext
    }, (res) => {
      resolve(res.statusCode);
    }).end();
  });
}

async function run() {
  for (const id of urls) {
    const jpg = await checkStatus(id, '.jpg');
    if (jpg === 200) {
      console.log(id, '->', 'https://iili.io/' + id + '.jpg');
      continue;
    }
    const png = await checkStatus(id, '.png');
    if (png === 200) {
      console.log(id, '->', 'https://iili.io/' + id + '.png');
      continue;
    }
    const webp = await checkStatus(id, '.webp');
     if (webp === 200) {
      console.log(id, '->', 'https://iili.io/' + id + '.webp');
      continue;
    }
    console.log(id, '->', 'NOT FOUND');
  }
}

run();
