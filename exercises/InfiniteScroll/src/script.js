document.addEventListener('DOMContentLoaded', () => {

  // Add your JS code below here
  const BASE_URL = "https://api.frontendexpert.io/api/fe/testimonials";
  const CORS = "https://corsproxy.io/?";
  const LIMIT = 5;

  let lastId = null;
  let isLoading = false;
  let hasNext = true;

  const container = document.getElementById("testimonial-container");
  const template = document.getElementById("testimonial-template");

  function appendTestimonials(testimonials) {
    testimonials.forEach(testimonial => {
      const clone = template.content.cloneNode(true);
      clone.querySelector("h3").innerText = `User #${testimonial.id}`;
      clone.querySelector("p").innerText = testimonial.message;
      container.appendChild(clone);
    });
  }

  //function that fetches the testimonials
  async function fetchTestimonials() {
    if (isLoading || !hasNext) return;

    isLoading = true;

    try {
      let url = `${BASE_URL}?limit=${LIMIT}`;
      if (lastId) url += `&after=${lastId}`;

      const finalUrl = CORS + encodeURIComponent(url);

      const res = await fetch(finalUrl);
      const data = await res.json();

      appendTestimonials(data.testimonials);

      if (data.testimonials.length > 0) {
        lastId = data.testimonials[data.testimonials.length - 1].id;
      }

      hasNext = data.hasNext;

    } catch (err) {
      console.error("Fetch error:", err);
    } finally {
      isLoading = false;
    }
  }

  //scroll funtion which adds 5 testimonial each time you have reached the bottom of the container
  function onScroll() {
    const bottom =
      container.scrollTop + container.clientHeight >= container.scrollHeight - 5;

    if (bottom) fetchTestimonials();
  }

  fetchTestimonials();

  // adds scroll to the testimonial container
  container.addEventListener("scroll", onScroll);
});
