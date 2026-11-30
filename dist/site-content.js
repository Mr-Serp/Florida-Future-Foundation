window.phynxtClientPromise.then(async client => {
  const {data, error} = await client.from('f3_site_content').select('slot,body');
  if (error) return;
  const slots = {'home-title': 'homepage-title', 'home-intro': 'homepage-intro'};
  for (const {slot, body} of data) {
    const element = document.getElementById(slots[slot]);
    if (element) element.textContent = body;
  }
}).catch(() => {
  // The original homepage copy is available even when the backend is offline.
});
