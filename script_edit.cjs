import fs from 'fs';

const pg1Images = [
  "https://iili.io/BZ3HA3g.jpg",
  "https://iili.io/BZ3JFVI.jpg",
  "https://iili.io/BZ3Jhf1.jpg",
  "https://iili.io/BZ3d919.jpg",
  "https://iili.io/BZ3dsEP.jpg",
  "https://iili.io/BZ3dMkG.jpg",
  "https://iili.io/BZ2yHAl.jpg",
  "https://iili.io/BZ396QI.jpg",
  "https://iili.io/BZ39Mkx.jpg",
  "https://iili.io/BZ32Kan.jpg"
];

const pg2Images = [
  "https://iili.io/BZ32OtR.jpg",
  "https://iili.io/BZ32Qol.jpg",
  "https://iili.io/BZ33IDv.jpg",
  "https://iili.io/BZ33Ws2.jpg",
  "https://iili.io/BZ33Pg1.jpg",
  "https://iili.io/BZ3FddX.jpg",
  "https://iili.io/BZ3FI29.jpg",
  "https://iili.io/BZ3FMkg.jpg",
  "https://iili.io/BZ3FNBp.jpg",
  "https://iili.io/BZ3FSvn.jpg",
  "https://iili.io/BZ3fhfp.jpg",
  "https://iili.io/BZ3fDzb.jpg",
  "https://iili.io/BZ3Fyjj.jpg",
  "https://iili.io/BZ3KoZv.jpg",
  "https://iili.io/BZ3KEMl.jpg",
  "https://iili.io/BZ3KwAu.jpg"
];

const pg3Images = [
  "https://iili.io/BZ3oKap.jpg",
  "https://iili.io/BZ3xdb9.jpg",
  "https://iili.io/BZ3o1ou.jpg",
  "https://iili.io/BZ3npu1.jpg",
  "https://iili.io/BZ3n8a2.jpg",
  "https://iili.io/BZ3CZmX.jpg",
  "https://iili.io/BZ3nGYN.jpg",
  "https://iili.io/BZ3CZmX.jpg",
  "https://iili.io/BZ3COdB.jpg",
  "https://iili.io/BZ3q7hG.jpg",
  "https://iili.io/BZ3qNCx.jpg",
  "https://iili.io/BZ3x61j.jpg",
  "https://iili.io/BZ3qZ3N.jpg",
  "https://iili.io/BZ3BB99.jpg",
  "https://iili.io/BZ3BwAX.jpg",
  "https://iili.io/BZ3BsDu.jpg",
  "https://iili.io/BZ3CdDg.jpg"
];

const pg4Images = [
  "https://iili.io/BZ3zL6G.jpg",
  "https://iili.io/BZ3IFFj.jpg",
  "https://iili.io/BZ3zd2R.jpg",
  "https://iili.io/BZ3IAKJ.jpg",
  "https://iili.io/BZ3I1oX.jpg",
  "https://iili.io/BZ3T9JR.jpg",
  "https://iili.io/BZ3IZWF.jpg",
  "https://iili.io/BZ3u4wB.jpg",
  "https://iili.io/BZ3AJnt.jpg",
  "https://iili.io/BZ3TMzP.jpg",
  "https://iili.io/BZ3zE3x.jpg",
  "https://iili.io/BZ3TyBe.jpg",
  "https://iili.io/BZ3unCF.jpg",
  "https://iili.io/BZ3ucCX.jpg"
];

function buildHero(images) {
  return [
    { url: images[0] || '', title: 'Welcome to our PG', subtitle: 'Experience comfortable living.' },
    { url: images[1] || '', title: 'Your Second Home', subtitle: 'All-inclusive packages with extensive amenities.' },
    { url: images[2] || '', title: 'Peaceful Environment', subtitle: 'Quiet, clean, and well-maintained property.' }
  ];
}

function buildGallery(images) {
  return images.map((url, index) => ({
    id: index + 1,
    url,
    title: 'Property View ' + (index + 1),
    span: 'col-span-1 row-span-1'
  }));
}

let datafile = fs.readFileSync('./src/data.ts', 'utf-8');

// Regex to replace galleryImages and heroImages
function replaceSection(id, images, content) {
    const heroStr = JSON.stringify(buildHero(images), null, 6).replace(/"([^"]+)":/g, '$1:');
    const galStr = JSON.stringify(buildGallery(images), null, 6).replace(/"([^"]+)":/g, '$1:');

    // we can use regex to replace specific field within the object of the id
    // This is tricky, a better way is to use a replacer but it's pure TS file.
    // Let's just find the start of the object with `id: '${id}',` and replace it using a script
    const idRegex = new RegExp(`'${id}':\\s*{[\\s\\S]*?(?:heroImages:\\s*\\[[\\s\\S]*?\\],)[\\s\\S]*?(?:galleryImages:\\s*[a-zA-Z0-9_\\[\\]]*|galleryImages:\\s*\\[[\\s\\S]*?\\])\\s*`, 'g');
    
    // Instead of regex let's just make the script write string replace
}

// Due to complexity of JS parsing in regex, I'll just write a script that does a cleaner replacement.
