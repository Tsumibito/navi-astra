/** @typedef {[name: string, longitude: number, latitude: number]} CoastalPoint */
/** @type {Record<string, Record<string, CoastalPoint[]>>} */
export const coastalPoints = {
  greece: {
    'aegean-sea': [['Lavrio', 24.06, 37.71], ['Syros', 24.94, 37.44], ['Kos', 27.31, 36.89]],
    'ionian-sea': [['Corfu', 19.85, 39.65], ['Lefkada', 20.71, 38.83], ['Meganisi', 20.78, 38.66]],
  },
  italy: {
    'western-mediterranean': [['Sanremo', 7.79, 43.82], ['Genova', 8.92, 44.41], ['La Spezia', 9.84, 44.10]],
    'tyrrhenian-sea': [['Portisco', 9.52, 41.03], ['Portoferraio', 10.33, 42.81], ['Porto Santo Stefano', 11.1293, 42.4392], ['Ostia', 12.2424, 41.7357], ['Gaeta', 13.5734, 41.2148], ['Procida', 14.03, 40.77]],
    'adriatic-sea': [['Trieste', 13.76, 45.65], ['Venezia', 12.35, 45.43], ['Ancona', 13.5, 43.62], ['Bari', 16.87, 41.14]],
    'ionian-sea': [['Taranto', 17.23, 40.47], ['Crotone', 17.14, 39.09], ['Siracusa', 15.29, 37.06]],
  },
  france: {
    'french-riviera': [['Cannes', 7.01, 43.55], ['Antibes', 7.13, 43.58], ['Villefranche-sur-Mer', 7.31, 43.70]],
    'tyrrhenian-sea': [['Bastia', 9.45, 42.7], ['Porto-Vecchio', 9.29, 41.59], ['Bonifacio', 9.17, 41.39]],
    'english-channel': [['Saint-Malo', -2.03, 48.64], ['Cherbourg', -1.62, 49.65], ['Le Havre', 0.1, 49.49]],
    'north-sea': [['Dunkerque', 2.37, 51.05], ['Gravelines', 2.10, 51.00]],
  },
  albania: {
    'adriatic-sea': [['Durrës', 19.45, 41.31], ['Vlorë', 19.48, 40.45]],
    'ionian-sea': [['Himarë', 19.74, 40.10], ['Sarandë', 20.00, 39.87]],
  },
  turkiye: {
    'aegean-sea': [['Çeşme', 26.30, 38.32], ['Bodrum', 27.43, 37.03], ['Gökova', 28.19, 37.03]],
    'eastern-mediterranean': [['Göcek', 28.94, 36.75], ['Kaş', 29.63, 36.20], ['Antalya', 30.61, 36.84]],
    'black-sea': [['Şile', 29.61, 41.18], ['Sinop', 35.15, 42.02], ['Samsun', 36.34, 41.30]],
  },
  spain: {
    'balearic-islands': [['Palma', 2.63, 39.56], ['Maó', 4.27, 39.89], ['Eivissa', 1.44, 38.91], ['La Savina', 1.42, 38.73]],
    'western-mediterranean': [['Roses', 3.18, 42.26], ['Barcelona', 2.19, 41.36], ['València', -0.32, 39.46], ['Dénia', 0.11, 38.84], ['Cartagena', -0.985, 37.597], ['Estepona', -5.16, 36.42], ['Gibraltar Strait', -5.54, 35.99]],
    'european-atlantic': [['Vigo', -8.73, 42.24], ['Baiona', -8.85, 42.12], ['Cádiz', -6.28, 36.54]],
    macaronesia: [['Lanzarote', -13.55, 28.95], ['Fuerteventura', -14.36, 28.05], ['Gran Canaria', -15.42, 28.14], ['Tenerife', -16.24, 28.48], ['La Gomera', -17.11, 28.09], ['La Palma', -17.77, 28.68], ['El Hierro', -17.98, 27.64]],
  },
  portugal: {
    'european-atlantic': [['Leixões', -8.70, 41.18], ['Cascais', -9.42, 38.69], ['Lagos', -8.67, 37.11]],
    macaronesia: [['Horta', -28.63, 38.53], ['Ponta Delgada', -25.67, 37.74], ['Funchal', -16.90, 32.65], ['Porto Santo', -16.31, 33.06]],
  },
  'united-kingdom': {
    'english-channel': [['Plymouth', -4.15, 50.36], ['Cowes', -1.30, 50.76], ['Brighton', -0.10, 50.81]],
    'north-sea': [['Lowestoft', 1.75, 52.47], ['Whitby', -0.61, 54.49], ['Eyemouth', -2.09, 55.87]],
    'european-atlantic': [['Falmouth', -5.07, 50.15], ['Oban', -5.48, 56.41], ['Stornoway', -6.39, 58.21]],
  },
  germany: {
    baltic: [['Kiel', 10.16, 54.37], ['Rostock', 12.09, 54.18], ['Stralsund', 13.10, 54.31]],
    'north-sea': [['Cuxhaven', 8.71, 53.87], ['Helgoland', 7.89, 54.18], ['Norderney', 7.17, 53.71]],
  },
  denmark: {
    baltic: [['Ærøskøbing', 10.41, 54.89], ['Svendborg', 10.62, 55.06], ['Bornholm · Rønne', 14.68, 55.10]],
    'north-sea': [['Esbjerg', 8.44, 55.47], ['Hvide Sande', 8.12, 56.00], ['Thyborøn', 8.22, 56.71]],
  },
  norway: {
    'northeast-atlantic': [['Ålesund', 6.15, 62.47], ['Bodø', 14.38, 67.29], ['Svolvær', 14.57, 68.23]],
    'north-sea': [['Stavanger', 5.73, 58.97], ['Egersund', 5.99, 58.45], ['Farsund', 6.80, 58.09]],
  },
  sweden: {
    baltic: [['Stockholm', 18.10, 59.32], ['Vaxholm', 18.35, 59.40], ['Sandhamn', 18.92, 59.29]],
    'north-sea': [['Göteborg', 11.88, 57.67], ['Marstrand', 11.58, 57.89], ['Smögen', 11.23, 58.35]],
  },
  mexico: {
    'gulf-of-mexico': [['Veracruz', -96.122564, 19.189206], ['Campeche', -90.5361, 19.8455], ['Yucalpetén', -89.7042, 21.2706]],
    'american-pacific': [['La Paz', -110.31, 24.17], ['Ensenada', -116.6214, 31.85496], ['Cabo San Lucas', -109.91, 22.88]],
    'western-caribbean': [['Isla Mujeres', -86.74, 21.23], ['Puerto Aventuras', -87.22, 20.50], ['Cozumel', -86.95, 20.52]],
  },
  panama: {
    'western-caribbean': [['Bocas del Toro', -82.24, 9.34], ['Portobelo', -79.65, 9.55], ['Guna Yala · El Porvenir', -78.95, 9.56]],
    'american-pacific': [['Amador', -79.54, 8.91], ['Taboga', -79.56, 8.80], ['Las Perlas · Contadora', -79.04, 8.63]],
  },
  cuba: {
    'western-caribbean': [['Cienfuegos', -80.45, 22.13], ['Cayo Largo', -81.55, 21.63]],
    caribbean: [['Santiago de Cuba', -75.83, 20.00], ['Siboney', -75.70, 19.96]],
  },
  'united-states': {
    'hawaiian-islands': [['Oʻahu', -157.84175, 21.28479], ['Maui', -156.51209, 20.79344], ['Lānaʻi', -156.88770, 20.74164], ['Kauaʻi', -159.35310, 21.95927], ['Hawaiʻi Island', -156.02430, 19.67128], ['Molokaʻi', -157.02976, 21.07958]],
    'north-american-atlantic': [['Newport, RI', -71.32, 41.49], ['Annapolis', -76.48, 38.98], ['Fort Lauderdale', -80.11, 26.11]],
    'american-pacific': [['Seattle', -122.41, 47.68], ['Anacortes', -122.61, 48.52], ['San Diego', -117.22, 32.72]],
  },
  canada: {
    'great-lakes': [['Toronto', -79.38, 43.64], ['Kingston', -76.48, 44.23], ['Tobermory', -81.66, 45.25]],
    'american-pacific': [['Vancouver', -123.13, 49.29], ['Sidney', -123.40, 48.65], ['Nanaimo', -123.94, 49.17]],
    'north-american-atlantic': [['Halifax', -63.57, 44.65], ['Lunenburg', -64.31, 44.37], ['Baddeck', -60.75, 46.10]],
  },
  'south-africa': {
    'south-atlantic': [['Cape Town', 18.44, -33.91], ['Saldanha', 17.95, -33.02], ['Langebaan', 18.03, -33.10]],
    'western-indian-ocean': [['Gqeberha', 25.63, -33.96], ['Durban', 31.03, -29.87], ['Richards Bay', 32.08, -28.80]],
  },
  egypt: {
    'red-sea': [['El Gouna', 33.68, 27.41], ['Hurghada', 33.84, 27.23], ['Port Ghalib', 34.65, 25.53]],
    'eastern-mediterranean': [['Alexandria', 29.88, 31.20], ['Port Said', 32.31, 31.26]],
  },
  thailand: {
    andaman: [['Phuket · Ao Po', 98.44, 8.07], ['Phang Nga Bay', 98.58, 8.20], ['Krabi', 98.90, 8.03]],
    'southeast-asia': [['Ko Samui', 99.94, 9.54], ['Ko Pha-ngan', 99.99, 9.71], ['Ko Tao', 99.82, 10.08]],
  },
  malaysia: {
    andaman: [['Langkawi · Telaga', 99.68, 6.37], ['Langkawi · Kuah', 99.85, 6.30]],
    'southeast-asia': [['Kota Kinabalu', 116.06, 5.98], ['Kudat', 116.85, 6.89], ['Labuan', 115.24, 5.27]],
  },
  morocco: {
    'western-mediterranean': [['M’diq', -5.32, 35.68], ['Al Hoceïma', -3.92, 35.25], ['Nador', -2.93, 35.18]],
    'european-atlantic': [['Asilah', -6.04, 35.47], ['Rabat', -6.83, 34.03], ['Agadir', -9.62, 30.42]],
  },
};
