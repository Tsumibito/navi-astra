// Expose only the edge country. Never cache a visitor's location in a shared response.
export function onRequestGet({request}) {
  const country = request.cf?.country;
  return Response.json({country:/^[A-Z]{2}$/.test(country) ? country : null},
    {headers:{"Cache-Control":"private, no-store"}});
}
