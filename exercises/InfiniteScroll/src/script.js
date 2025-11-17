document.addEventListener("DOMContentLoaded", () => {
  console.log("Page loaded, JavaScript is running!");

  const BASE_URL =
    "https://corsproxy.io/https://api.frontendexpert.io/api/fe/testimonials";
  const LIMIT = 5;

  let lastId = null;
  let hasNext = true;
  let isFetching = false;

  const testimonialContainer = document.getElementById("testimonial-container");
  const template = document.querySelector("template");

  let randomUsers = [];

  async function fetchRandomUsers(count) {
    const response = await fetch(
      `http://corsproxy.io/https://randomuser.me/api/?results=${count}`
    );
    const { results } = await response.json();
    return results;
  }

  function getRandomUser() {
    if (userIndex >= randomUsers.length) {
      userIndex = 0;
    }
    return randomUsers[userIndex++];
  }

  async function fetchTestimonials() {
    if (isFetching || !hasNext) return;

    isFetching = true;

    let url = `${BASE_URL}?limit=${LIMIT}`;
    if (lastId) {
      url += `&after=${lastId}`;
    }

    const response = await fetch(url);
    const data = await response.json();

    randomUsers = await fetchRandomUsers(data.testimonials.length);
    userIndex = 0;

    hasNext = data.hasNext;

    data.testimonials.forEach((testimonial) => {
      const user = getRandomUser();

      const clone = template.content.cloneNode(true);

      const img = clone.querySelector("img");
      img.src = user.picture.large;
      img.alt = "User avatar";

      const fullName = `${user.name.first} ${user.name.last}`;
      clone.querySelector(".name").textContent = fullName;
      clone.querySelector(".text").textContent = testimonial.message;

      testimonialContainer.appendChild(clone);

      lastId = testimonial.id;
    });

    isFetching = false;
  }

  function handleScroll() {
    const { scrollTop, scrollHeight, clientHeight } = testimonialContainer;

    if (scrollTop + clientHeight >= scrollHeight - 1) {
      fetchTestimonials();
    }
  }

  testimonialContainer.addEventListener("scroll", handleScroll);

  fetchTestimonials();
});
