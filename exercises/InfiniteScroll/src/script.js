document.addEventListener('DOMContentLoaded', () => {
  console.log("Page loaded, JavaScript is running!");

  // Add your JS code below here
  const testimonialContainer = document.getElementById("testimonial-container");
  let loading = false;
  let after = 55;
  let hasNext = true;

  ////////////////////////////////////////////
  async function fetchTestimonialUrl () {
    if (loading || !hasNext) return;
    loading = true;

    const testimonialUrl = await fetch(`https://corsproxy.io/https://api.frontendexpert.io/api/fe/testimonials?limit=5&after=${after}`);
    const data = await testimonialUrl.json();

    if(!data.testimonials.length) {
      hasNext = false;
      loading = false;
      return;
    }
  
    // tilføjer testimonials
    data.testimonials.forEach(item => {
      getTestimonialContainer(item);
    });

    // opdatere after til næste kald
    after = data.testimonials[data.testimonials.length - 1].id;

    loading = false;
  }



  ////////////////////////////////////////////
  function getTestimonialContainer(item) {
    const div = document.createElement('div');
    div.className = 'testimonial';

    const avatar = `https://i.pravatar.cc/100?u=${item.id}`;
    const name = generateRandomPerson(Number(item.id));    
    
    div.innerHTML = `
      <div class="testimonial-content">
        <img src="${avatar}" alt="avatar">
        <div>
          <h3>${name}</h3>
          <p class="message">${item.message}</p>
        </div>
      </div>
    `;

    testimonialContainer.appendChild(div);
  }

  ////////////////////////////////////////////
  function generateRandomPerson(id) {
    const firstNames = ["Alice", "Bob", "Charlie", "David", "Eva", "Frank", "Grace", "Hannah", "Ian", "Jane"];
    const lastNames = ["Smith", "Johnson", "Lee", "Miller", "Walker", "Hall", "Young", "Allen"];

    const f = firstNames[id % firstNames.length];
    const l = lastNames[id % lastNames.length];

    return `${f} ${l}`;
  }

  ////////////////////////////////////////////
  // scroll event listener på testimonial container
  testimonialContainer.addEventListener('scroll', () => {
    const bottom = testimonialContainer.scrollTop + testimonialContainer.clientHeight >= testimonialContainer.scrollHeight - 10;

    if(bottom){
      fetchTestimonialUrl();
    }
  });


  fetchTestimonialUrl();
});