import sharp from 'sharp'
const f = ['fotos-originais/fogsale-desktop.png','fotos-originais/tabby-desktop.png','fotos-originais/fogsale-mobile.png','fotos-originais/tabby-mobile.png']
const imgs = await Promise.all(f.map(async (p, i) => sharp(p).resize(i < 2 ? 720 : 360, i < 2 ? 450 : 780, { fit: 'contain', background: '#333' }).png().toBuffer()))
await sharp({ create: { width: 1440, height: 1230, channels: 3, background: '#222' } }).composite([{input:imgs[0],left:0,top:0},{input:imgs[1],left:720,top:0},{input:imgs[2],left:0,top:450},{input:imgs[3],left:720,top:450}]).png().toFile(process.env.OUT)
