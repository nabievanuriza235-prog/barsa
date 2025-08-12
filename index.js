const API_URL = "https://www.themealdb.com/api/json/v1/1/search.php?f=c"
const foodDiv = document.getElementById("foods")
const freeBtn = document.getElementById("free-btn")
const flags = document.querySelector(".flags")

const areasWithFlags = [
  {
    area: "American",
    countryCode: "US",
    flag: "https://flagcdn.com/48x36/us.png"
  },
  {
    area: "British",
    countryCode: "GB",
    flag: "https://flagcdn.com/48x36/gb.png"
  },
  {
    area: "Canadian",
    countryCode: "CA",
    flag: "https://flagcdn.com/48x36/ca.png"
  },
  {
    area: "Chinese",
    countryCode: "CN",
    flag: "https://flagcdn.com/48x36/cn.png"
  },
  {
    area: "Croatian",
    countryCode: "HR",
    flag: "https://flagcdn.com/48x36/hr.png"
  },
  {
    area: "Dutch",
    countryCode: "NL",
    flag: "https://flagcdn.com/48x36/nl.png"
  },
  {
    area: "Egyptian",
    countryCode: "EG",
    flag: "https://flagcdn.com/48x36/eg.png"
  },
  {
    area: "Filipino",
    countryCode: "PH",
    flag: "https://flagcdn.com/48x36/ph.png"
  },
  {
    area: "French",
    countryCode: "FR",
    flag: "https://flagcdn.com/48x36/fr.png"
  },
  {
    area: "Greek",
    countryCode: "GR",
    flag: "https://flagcdn.com/48x36/gr.png"
  },
  {
    area: "Indian",
    countryCode: "IN",
    flag: "https://flagcdn.com/48x36/in.png"
  },
  {
    area: "Irish",
    countryCode: "IE",
    flag: "https://flagcdn.com/48x36/ie.png"
  },
  {
    area: "Italian",
    countryCode: "IT",
    flag: "https://flagcdn.com/48x36/it.png"
  },
  {
    area: "Jamaican",
    countryCode: "JM",
    flag: "https://flagcdn.com/48x36/jm.png"
  },
  {
    area: "Japanese",
    countryCode: "JP",
    flag: "https://flagcdn.com/48x36/jp.png"
  },
  {
    area: "Kenyan",
    countryCode: "KE",
    flag: "https://flagcdn.com/48x36/ke.png"
  },
  {
    area: "Malaysian",
    countryCode: "MY",
    flag: "https://flagcdn.com/48x36/my.png"
  },
  {
    area: "Mexican",
    countryCode: "MX",
    flag: "https://flagcdn.com/48x36/mx.png"
  },
  {
    area: "Moroccan",
    countryCode: "MA",
    flag: "https://flagcdn.com/48x36/ma.png"
  },
  {
    area: "Polish",
    countryCode: "PL",
    flag: "https://flagcdn.com/48x36/pl.png"
  },
  {
    area: "Portuguese",
    countryCode: "PT",
    flag: "https://flagcdn.com/48x36/pt.png"
  },
  {
    area: "Russian",
    countryCode: "RU",
    flag: "https://flagcdn.com/48x36/ru.png"
  },
  {
    area: "Spanish",
    countryCode: "ES",
    flag: "https://flagcdn.com/48x36/es.png"
  },
  {
    area: "Thai",
    countryCode: "TH",
    flag: "https://flagcdn.com/48x36/th.png"
  },
  {
    area: "Tunisian",
    countryCode: "TN",
    flag: "https://flagcdn.com/48x36/tn.png"
  },
  {
    area: "Turkish",
    countryCode: "TR",
    flag: "https://flagcdn.com/48x36/tr.png"
  },
  {
    area: "Vietnamese",
    countryCode: "VN",
    flag: "https://flagcdn.com/48x36/vn.png"
  }
];
for (const flag of areasWithFlags ) {
    flags.innerHTML += `
        <img src="${flag.flag}" alt="">
    
    `
}
freeBtn.onclick = () => {
    window.location.href = "api.html"
}

let foods = null

function getFoods() {
    fetch(API_URL)
        .then(response => response.json())
        .then(data => {
            console.log(data.meals);
            foods = data.meals
            for (const f of data.meals) {
                foodDiv.innerHTML += `
        <div class="card text-warning" style="width: 18rem;">
  <img src="${f.strMealThumb}" class="card-img-top" alt="...">
  <div class="card-body">
    <h5 class="card-title text-center">${f.strMeal}</h5>
  </div>
</div>`
            }
        })
}

// const cards = document.querySelectorAll()

getFoods()


