document.addEventListener('DOMContentLoaded', () => {
  console.log("Page loaded, JavaScript is running!");

  // Add your JS code below here
  let isLoading = false;
let after = '';
const testimonialContainer = document.getElementById('testimonial-container');
const apiUrl = 'https://api.frontendexpert.io/api/fe/testimonials';

async function fetchTestimonials() {
    if (isLoading) return;
    isLoading = true;

    const url = `${apiUrl}?limit=5${after ? `&after=${after}` : ''}`;
    const proxyUrl = `https://corsproxy.io/?url=${encodeURIComponent(url)}`;

    try {
        const response = await fetch(proxyUrl);
        const data = await response.json();
        
        if (!after) {
            const heading = document.createElement('h2');
            heading.textContent = 'Testimonials';
            heading.style.textAlign = 'center';
            heading.style.margin = '20px 0';
            heading.style.color = 'white';
            testimonialContainer.appendChild(heading);
          }
          
        if (data.testimonials.length > 0) {
            after = data.testimonials[data.testimonials.length - 1].id;
        }

        data.testimonials.forEach(testimonial => {
            const div = document.createElement('div');
            div.classList.add('testimonial');
            div.textContent = testimonial.message;
            testimonialContainer.appendChild(div);
        });

        if (!data.hasNext) {
          testimonialContainer.removeEventListener('scroll', handleScroll);
        }
    } catch (error) {
        console.error('Fejl ved hentning af testimonials:', error);
    } finally {
        isLoading = false;
    }
}

function handleScroll() {
    const { scrollTop, scrollHeight, clientHeight } = testimonialContainer;
    if (scrollTop + clientHeight >= scrollHeight - 10) {
        fetchTestimonials();
    }
}

testimonialContainer.addEventListener('scroll', handleScroll);

fetchTestimonials();
});