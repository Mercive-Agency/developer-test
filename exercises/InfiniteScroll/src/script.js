"use strict";

document.addEventListener("DOMContentLoaded", () => {
  console.log("Page loaded, JavaScript is running!");

  // Add your JS code below here
  let isHasNext = true;
  let currentTesti = 5;
  let after = null;
  const container = document.querySelector("#testimonial-container");

  function fetchData() {
    if (!isHasNext) {
      return;
    }
    let apiUrl = `https://api.frontendexpert.io/api/fe/testimonials?limit=${currentTesti}`;

    if (after !== null) {
      apiUrl += `&after=${after}`;
    }

    fetch(`https://corsproxy.io/?url=${encodeURIComponent(apiUrl)}`)
      .then((response) => response.json())
      .then((data) => {
        //console.log(data);

        let testimonials = data.testimonials;

        isHasNext = data.hasNext;

        testimonials.forEach((testimonial) => {
          after = testimonial.id;
        });

        testimonials.forEach((e) => {
          container.innerHTML += `
        <div class="testimonial">
          <div class="img-placeholder">${e.id}</div>
          <div>
            <h3>Unknown Author ${e.id}</h3>
            <p class="message">${e.message}</p>
          </div>
        </div>
      `;
        });
      })
      .catch((error) => console.error("Error fetching data:", error));
  }
  fetchData();

  container.addEventListener("scroll", () => {
    if (container.scrollTop + container.clientHeight >= container.scrollHeight - 10) {
      fetchData();
    }
  });
});
