import sharp from 'sharp'
const w = (src, dst, width, q = 82) => sharp(src).resize({ width }).webp({ quality: q }).toFile(`public/fotos/${dst}.webp`)
await sharp('fotos-originais/avatar.png').resize(160, 160).webp({ quality: 85 }).toFile('public/fotos/avatar.webp')
for (const n of ['fogsale', 'tabby']) {
  await w(`fotos-originais/${n}-desktop.png`, `${n}-desktop`, 1200)
  await w(`fotos-originais/${n}-mobile.png`, `${n}-mobile`, 390)
}
await sharp('public/favicon.svg').resize(180, 180).png().toFile('public/apple-touch-icon.png')
