// Replaces the small grain/field images with the full-size originals from the design mockup.
// Run once on your computer: npm run fetch-images  (the links may expire).
import { writeFile } from 'node:fs/promises'
const images = {
  "hero-field": "https://lh3.googleusercontent.com/aida/ALJJyrBqjxFKOs5eqcOiOCurDRw5hGdAqgFvqX3AWa8Dpibi4XomrmlrJM3Dee_8VKDNa95dBr_1jchiWaXlkuIphC0TvTm1FbWq3Axa_Ib3QpD6aMCNH-V36dN0Y3QRei4lsBC-xpMFsv_p2rsFluMHHcn_OWJ4vACeKwJynDgD7EHLMAuE5NubLAi6Mg5kSKoM3kZqtiVLVpKEVs4YokPTDb-rxLZxR3Vpz7X11ntAVAe7Rkoq3otrrGp1lJKr7nuG",
  "khapli-closeup": "https://lh3.googleusercontent.com/aida/ALJJyrDp6wRQEay2hQXnzLVn56B-eCAMWHQqgeT2dblTsdEc4ekDy89WzPZEttD61wbHieKjBu6lI6qKmx9wbG5fj5iLGyGrqPo1JK2VEG6cZlB8cWy0CKez6ldLIK2Wp7NDFskdzc0jy5tGZNkiJFynfliUVHc1JfxjVSTHAarX2b0l6UYRrIq_eYtIJsxkhlssguEY7jDGBR2yYR8x_8YR-N73iMLHVAXPUORZaYOMMKrH0cv4DJHrdwUrlIHry4wn2p4",
  "crop-khapli": "https://lh3.googleusercontent.com/aida/ALJJyrDp6wRQEay2hQXnzLVn56B-eCAMWHQqgeT2dblTsdEc4ekDy89WzPZEttD61wbHieKjBu6lI6qKmx9wbG5fj5iLGyGrqPo1JK2VEG6cZlB8cWy0CKez6ldLIK2Wp7NDFskdzc0jy5tGZNkiJFynfliUVHc1JfxjVSTHAarX2b0l6UYRrIq_eYtIJsxkhlssguEY7jDGBR2yYR8x_8YR-N73iMLHVAXPUORZaYOMMKrH0cv4DJHrdwUrlIHry4wn2p4",
  "crop-chana": "https://lh3.googleusercontent.com/aida/ALJJyrD1Ltj4oTquPtlfF9PeGFTQLuTVnN_gjEhwqJnQ6Ke381qROKfz6TWolYdtvWZXsQxLFjDiXUCTAnOr92k6DLVh1JcjSijgfGa0XCDPxRHKD7Zn6WXgs5pNOe3MVSnAbw0KkWCeHjbBJoCiUE-gm4gZEsZSzMAx6PsXIucFGpS9GvobL8iQBEDG0QJMovtM2bLVyK1mpFDPfgPQOIWBsontAhgatfo7pMZyEhljOyhijkMPSFaZhWIzf0U",
  "crop-moong": "https://lh3.googleusercontent.com/aida/ALJJyrCYJsRIA8InG3dGwK8tTvtkg7VWiCLYyZe49lWSdNMKVYPWyW5FamnVKcd9cH85MN6AYlvFxHJyJ1DYc_BhqVjN06g7-xHC0d6XnZq2gqHoTvZqazywT3lPZKURBpE8Oo3c27dSKhMd5dP58daN3HMO8SRNFGVtnxIt-tDFE_GpYrMYarjUk0x1FglEFc5LWT1gH6ZJKEv5wbPppo1RPtafHNEg1Awhfz8cCytvf20_3N-sFPM",
  "crop-tur": "https://lh3.googleusercontent.com/aida/ALJJyrAQfW7iGRLJzBbZAmkyY0sxvoqichFEShJIrIZKyCtLn5t562yfC2G0nQB-eoZdhKZcR--dPZsX4rFTYMiy9aEeFCMB5Lgy5qFy1Nk-ozgT0a8vJORtToYyVE2HNvqxgZmweriTnzD_WnbdPmsGUupyFW8jjfUkcbaxyy-EjeeIO5ztU1ZS9ZsyZeS88ucB49eGJtNeey8xN4L6TjabyG5AdlljtqFqyBeKw7KUJEVr4Iih",
  "crop-soybean": "https://lh3.googleusercontent.com/aida/ALJJyrBjPhtG-pF2hQ9hz-O3V-bpaXBkBepT-2PlhtvANWY3hkL1BfDfXkEJX5fqqvV0RYDaBkTFO37X0cS3m9yh6PzquCyNMOr0-W82TnzwkY-LNdWLCzwVHPR7332En-UmMzIjRilfwsoC7uJhcU_gZPypIdhxvo0l1iZINKVYdPTeSrzaWwQnFK0PCORm60uMq0a9Fh_cyUzYhxLEAwb-eVsmsn6-YLQg24CDAWdEDFrQ0cApAHCnHg",
  "crop-lokwan": "https://lh3.googleusercontent.com/aida/ALJJyrB9i46WzHoBJRC-7OeZRdDCE7lA5ZE-5pb6P5qGru9YPklotSpjzfPsQ8nOb8im1j16x4Bs47mSIoUHPZfLlJ2jDih6uyD4msdUQHdLLRm5L7Q5Z_7GJXbq00_9_2aiXflwy0VUgjGAI__jGRSas5oxkgX2NrwlUsZcbGETI8G53sKhlekPi36hRNJpetp2dj5YlfwXx5cvRcD00sBlCsnH2l2ekNH2du26Ii1-gBREt9G65TlIP-Qg9jFpbw",
  "crop-bajra": "https://lh3.googleusercontent.com/aida/ALJJyrCpkUxs-VzKHiUn1OO_qbBYh9xgoii3DuGa5FlpVVAPp-uyCq5r5O2YGylqlXcXaGFtt1PFiEPgu2zWN8_QCiIQaHO_JEk5u9Je4r9Yee0wwuX-xh3KBmHbg62o1Gztu-6uA1ndsxQ3RPvwEZLn_bWKEQmv4PtBjaCvLkL1ZYLc4dc8tp0Obu2agxWNqCEz-vNyev8boZ-zvBNibBz8fjQ-OYtPKjtwuQQfBJRre318JB3svA",
  "crop-jowar": "https://lh3.googleusercontent.com/aida/ALJJyrBXHY9sATLi07pRxTSc1K1EaMKTLUoFgqPcD7Uvly-YhHsOWyU1jKyLqtB_5b--iRK-A1DIcHlcp-B1YAZu5SE5_1J02xEkzZ19lxWXQSuq2wW8wsBJ25FF6Z64COlSN9O89pJxEArfjADHPUZMi8bT-k0qnOBdfNrKEF3jtE8SbwWFNM3k_Uua60nIIWFQNXkMV_RggM9FPwrE8AMVlENAfewKmXlETVgiVS5a3MQZoqUxe445pA1sw8M"
}
for (const [name, url] of Object.entries(images)) {
  try {
    const res = await fetch(`${url}=s1600`)
    if (!res.ok || !res.headers.get('content-type')?.startsWith('image/')) throw new Error(`HTTP ${res.status}`)
    await writeFile(`public/images/${name}.jpg`, Buffer.from(await res.arrayBuffer()))
    console.log('saved', name)
  } catch (e) {
    console.log('kept existing', name, '-', e.message)
  }
}
