const modal = document.getElementById('galleryModal');
const carousel = document.getElementById('siCarousel');

const PROJECTS = {
    bloomberg: [
        {
            type: 'image',
            img: 'images/architectural-design.png',
            title: 'Bloomberg Student Center',
            start: 'March 2018',
            by: 'Foster + Partners',
            text: `Flexible learning spaces with a central atrium that acts as a social condenser. The plan emphasizes daylight, acoustic comfort, and intuitive circulation. Phased delivery enabled early occupancy of lower floors while lab wings completed commissioning.`
        },
        {
            type: 'text',
            title: 'Technical Brief',
            text: `The structure utilizes a hybrid steel-concrete frame which combines the strengths of both materials to provide optimal support and stability. The steel frame allows for faster construction due to its prefabricated nature, while the concrete elements add durability and thermal mass, contributing to energy efficiency.`
        },
        {
            type: 'image',
            img: 'images/Designer-1.png',
            title: 'Construction Phase',
            start: '2023',
            by: 'Turner Construction',
            text: 'To expedite the project completion, prefabricated facade elements and energy-efficient envelope systems were implemented. These systems not only streamlined the construction process by reducing on-site labor and assembly time but also enhanced the building’s overall sustainability by improving thermal performance and reducing energy consumption.'
        },
        {
            type: 'image',
            img: 'images/is-there-a-specific-style-of-architecture-for-these-curvy-v0-ka0sb7bseo4a1.webp',
            title: 'Construction Phase',
            start: '2015',
            by: 'Turner Construction',
            text: 'To expedite the project completion, prefabricated facade elements and energy-efficient envelope systems were implemented. These systems not only streamlined the construction process by reducing on-site labor and assembly time but also enhanced the building’s overall sustainability by improving thermal performance and reducing energy consumption.'
        },
        {
            type: 'image',
            img: 'images/is-there-a-specific-style-of-architecture-for-these-curvy-v0-tphowkiseo4a1.jpg',
            title: 'Construction Phase',
            start: '2025',
            by: 'Turner Construction',
            text: 'To expedite the project completion, prefabricated facade elements and energy-efficient envelope systems were implemented. These systems not only streamlined the construction process by reducing on-site labor and assembly time but also enhanced the building’s overall sustainability by improving thermal performance and reducing energy consumption.'
        }
    ],
    harborfront: [
        {
            type: 'image',
            img: 'images/Designer-1.png',
            title: 'Harborfront Pavilion',
            start: '2020',
            by: 'Bjarke Ingels Group',
            text: 'A cultural waterfront hub with lightweight timber grid and public boardwalk.'
        },
        {
            type: 'text',
            title: 'Community Impact',
            text: `Now serves as a public exhibition space, hosting art shows and small concerts near the dockside district.`
        }
    ]
};

function openModal(key) {
    const slides = PROJECTS[key];
    if (!slides) return;

    carousel.innerHTML = slides.map(s => {
        if (s.type === 'text') {
            return `
        <div class="si-slide text-only">
          <div class="si-slide__info">
            <h3>${s.title}</h3>
            <p>${s.text}</p>
          </div>
        </div>`;
        } else {
            return `
        <div class="si-slide">
          <img src="${s.img}" alt="">
          <div class="si-slide__info">
            <h3>${s.title}</h3>
            <div class="si-meta">
              <span>Started: ${s.start}</span>
              <span>By: ${s.by}</span>
            </div>
            <p>${s.text}</p>
          </div>
        </div>`;
        }
    }).join('');

    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    updateActiveSlide();
}

function closeModal() {
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
    carousel.innerHTML = '';
}

document.querySelectorAll('.si-project').forEach(el => {
    el.addEventListener('click', e => {
        e.preventDefault();
        openModal(el.dataset.gallery);
    });
});
modal.addEventListener('click', e => {
    if (e.target.dataset.close) closeModal();
});
document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
});

/* ===== Active Slide Logic (Centering) ===== */
function updateActiveSlide() {
    const slides = [...carousel.querySelectorAll('.si-slide')];
    if (!slides.length) return;

    const cRect = carousel.getBoundingClientRect();
    const mid = cRect.top + cRect.height / 2; // center of the carousel view
    let closest = null, minDist = Infinity;

    slides.forEach(slide => {
        const sRect = slide.getBoundingClientRect();
        const center = sRect.top + sRect.height / 2;
        const dist = Math.abs(mid - center);
        const scale = Math.max(0.86, 1 - dist / (cRect.height * 0.9));

        slide.style.transform = `scale(${scale})`;
        slide.style.opacity = scale > 0.97 ? 1 : 0.72;

        if (dist < minDist) { minDist = dist; closest = slide; }
    });

    slides.forEach(s => s.classList.remove('active'));
    if (closest) closest.classList.add('active');
}

/* Snap to nearest after user stops scrolling */
let scrollTimeout;
carousel.addEventListener('scroll', () => {
    requestAnimationFrame(updateActiveSlide);
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(snapToNearest, 140);
});

function snapToNearest() {
    const slides = [...carousel.querySelectorAll('.si-slide')];
    if (!slides.length) return;

    const cRect = carousel.getBoundingClientRect();
    const mid = cRect.top + cRect.height / 2;
    let closest = null, minDist = Infinity;

    slides.forEach(slide => {
        const r = slide.getBoundingClientRect();
        const center = r.top + r.height / 2;
        const d = Math.abs(mid - center);
        if (d < minDist) { minDist = d; closest = slide; }
    });
    if (closest) closest.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

/* Make sure first paint is correct (after images load) */
window.addEventListener('load', updateActiveSlide);



/* Spotlight mouse tracking on info boxes */
carousel.addEventListener('pointermove', (e) => {
    const el = e.target.closest('.si-slide__info');
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty('--mx', `${x}%`);
    el.style.setProperty('--my', `${y}%`);
});



////////////////// search bar ///////////////
// JavaScript to handle showing search suggestions
function showSuggestions(query) {
  const suggestionsList = document.getElementById('suggestions');
  suggestionsList.innerHTML = ''; // Clear previous suggestions

  if (query.length < 2) {
    suggestionsList.style.display = 'none';
    return;
  }

  // Example search data, can be replaced with dynamic data from an API
  const suggestions = ['Landscape', 'Engineering', 'Architecture', 'Planning', 'Products', 'Museum'];
  const filteredSuggestions = suggestions.filter(s => s.toLowerCase().includes(query.toLowerCase()));

  if (filteredSuggestions.length > 0) {
    suggestionsList.style.display = 'block';
    filteredSuggestions.forEach(suggestion => {
      const li = document.createElement('li');
      li.textContent = suggestion;
      li.onclick = function() {
        document.getElementById('search').value = suggestion; // Set search input to selected suggestion
        suggestionsList.style.display = 'none'; // Hide suggestions after selection
      };
      suggestionsList.appendChild(li);
    });
  } else {
    suggestionsList.style.display = 'none';
  }
}
