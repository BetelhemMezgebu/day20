const form = document.querySelector("#searchForm");
const input = document.querySelector("#countryInput");
const out = document.querySelector("#facts");

function render(parent, label, value) {
  const div = document.createElement("div");

  const strong = document.createElement("strong");
  strong.textContent = `${label}: `;

  const span = document.createElement("span");
  span.textContent = value;

  div.appendChild(strong);
  div.appendChild(span);

  parent.appendChild(div);
}

async function showCountry(name) {
  out.textContent = "Loading...";

  try {
    const res = await fetch(
      `https://restcountries.com/v3.1/name/${encodeURIComponent(name)}`
    );

    if (!res.ok) {
      throw new Error("Country not found");
    }

    const countries = await res.json();
    const country = countries[0];

    out.innerHTML = "";

    render(
      out,
      "Country",
      country.name.common
    );

    render(
      out,
      "Capital",
      country.capital?.[0] || "N/A"
    );

    render(
      out,
      "Population",
      country.population.toLocaleString()
    );

    render(
      out,
      "Region",
      country.region
    );

    const currencies = country.currencies
      ? Object.values(country.currencies)
          .map((currency) => currency.name)
          .join(", ")
      : "N/A";

    render(
      out,
      "Currencies",
      currencies
    );

    const flag = document.createElement("img");

    flag.src = country.flags.png;
    flag.alt = `${country.name.common} flag`;

    out.appendChild(flag);

  } catch (error) {
    out.textContent = error.message;
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const countryName = input.value.trim();

  if (countryName === "") {
    out.textContent = "Please enter a country name.";
    return;
  }

  showCountry(countryName);
});

showCountry("Ethiopia");