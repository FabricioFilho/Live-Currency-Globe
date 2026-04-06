const countries = [
  { name: "United States",   currency: "USD", lat: 37.09,  lng: -95.71  },
  { name: "Eurozone",        currency: "EUR", lat: 50.85,  lng: 4.35    },
  { name: "Japan",           currency: "JPY", lat: 36.20,  lng: 138.25  },
  { name: "United Kingdom",  currency: "GBP", lat: 55.37,  lng: -3.43   },
  { name: "China",           currency: "CNY", lat: 35.86,  lng: 104.19  },
  { name: "Australia",       currency: "AUD", lat: -25.27, lng: 133.77  },
  { name: "Canada",          currency: "CAD", lat: 56.13,  lng: -106.34 },
  { name: "Switzerland",     currency: "CHF", lat: 46.81,  lng: 8.22    },
  { name: "India",           currency: "INR", lat: 20.59,  lng: 78.96   },
  { name: "Brazil",          currency: "BRL", lat: -14.23, lng: -51.92  },
  { name: "South Korea",     currency: "KRW", lat: 35.90,  lng: 127.76  },
  { name: "Mexico",          currency: "MXN", lat: 23.63,  lng: -102.55 },
  { name: "Singapore",       currency: "SGD", lat: 1.35,   lng: 103.81  },
  { name: "Norway",          currency: "NOK", lat: 60.47,  lng: 8.46    },
  { name: "Sweden",          currency: "SEK", lat: 60.12,  lng: 18.64   },
  { name: "South Africa",    currency: "ZAR", lat: -30.55, lng: 22.93   },
  { name: "Russia",          currency: "RUB", lat: 61.52,  lng: 105.31  },
  { name: "Saudi Arabia",    currency: "SAR", lat: 23.88,  lng: 45.07   },
  { name: "Turkey",          currency: "TRY", lat: 38.96,  lng: 35.24   },
  { name: "Argentina",       currency: "ARS", lat: -38.41, lng: -63.61  },
];

const pairs = {
  USD: ["EUR", "JPY", "GBP", "CNY", "BRL", "AUD", "CAD", "CHF"],
}

const globe = new Globe(document.getElementById('globeViz'))
.globeImageUrl('//cdn.jsdelivr.net/npm/three-globe/example/img/earth-blue-marble.jpg')
.backgroundImageUrl('//cdn.jsdelivr.net/npm/three-globe/example/img/night-sky.png')
.enablePointerInteraction(true)  
.showAtmosphere(true)
.atmosphereColor('lightskyblue') 
.atmosphereAltitude(0.25)
.pointColor('color')      // which field to use for color
.pointLabel('label')      // which field to use for tooltip
.pointAltitude(0)       // how tall the dot is, 0 = flat
.pointRadius('size')       // size of the dot
.arcColor('color')
.arcAltitude(0.2)
.arcDashLength(() => Math.random())
.arcDashGap(() => Math.random())
.arcDashAnimateTime(() => Math.random() * 4000 + 500);

globe.controls().autoRotate = true;
globe.controls().autoRotateSpeed = 0.8;  // lower = slower, try between 0.3 and 1

setTimeout(() => {
    const loading = document.getElementById('loading');
    loading.style.opacity = '0';
    setTimeout(() => loading.remove(), 800);
}, 1800);

  

let rates = {};

let buildArcs = () => {
    const arcs = [];

    for (const from in pairs){
        const fromCountry = countries.find(c => c.currency === from);
        for(const to of pairs[from]){
            const toCountry = countries.find(c => c.currency === to);
            arcs.push({
                startLat: fromCountry.lat,
                startLng: fromCountry.lng,
                endLat: toCountry.lat,
                endLng: toCountry.lng,
                color: rates[toCountry.currency] >= 1 ? '#FF4D4D' : '#00C48C'
            })
        }
    }

    return arcs;
}

let buildMarkers = () => {
    const markers = countries.map((country) => ({
        lat: country.lat,
        lng: country.lng,
        size: 1,
        label: `${country.name}<br>${country.currency}<br>${rates[country.currency].toFixed(2)}`,
        color: country.currency === 'USD' ? '#FFD700' 
            : rates[country.currency] >= 1 ? '#FF4D4D' 
            : '#00C48C'
    }));

    return markers;
}


fetch('https://open.er-api.com/v6/latest/USD')
  .then(res => res.json())
  .then(data => {
    rates = data.rates;

    globe.pointsData(buildMarkers())
    globe.arcsData(buildArcs())
  })
  .catch(err => console.log("There has been a problem with the request: " + err.messsage));

  