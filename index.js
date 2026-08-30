// Firebase Config & Initialization
const firebaseConfig = {
  apiKey: "AIzaSyBBzdTftkGW0cfXuirlv9Ni9eCPNKdY9e0",
  authDomain: "fixora-98a7d.firebaseapp.com",
  projectId: "fixora-98a7d",
  storageBucket: "fixora-98a7d.firebasestorage.app",
  messagingSenderId: "923488878664",
  appId: "1:923488878664:web:c47dc6e4ca6a0953d0587d",
  measurementId: "G-J9HZPXPQ0L"
};

if (typeof firebase !== "undefined") {
  firebase.initializeApp(firebaseConfig);
}

// Service Providers Data
const providers = [
  { 
    id: 1, 
    name: "FixOra AC Care", 
    category: "AC Repair", 
    rating: 4.8, 
    reviews: 120, 
    location: "Karachi", 
    price: "Rs. 2,000", 
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=600&auto=format&fit=crop" 
  },
  { 
    id: 2, 
    name: "FlowMaster Plumbing", 
    category: "Plumbing", 
    rating: 4.7, 
    reviews: 98, 
    location: "Karachi", 
    price: "Rs. 1,500", 
    image: "https://images.unsplash.com/photo-1505798577917-a65157d3320a?q=80&w=600&auto=format&fit=crop" 
  },
  { 
    id: 3, 
    name: "Spark Tech Electric", 
    category: "Electrician", 
    rating: 4.9, 
    reviews: 150, 
    location: "Karachi", 
    price: "Rs. 1,200", 
    image: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?q=80&w=600&auto=format&fit=crop" 
  },
  { 
    id: 4, 
    name: "PureClean Services", 
    category: "Cleaning", 
    rating: 4.6, 
    reviews: 110, 
    location: "Karachi", 
    price: "Rs. 1,000", 
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=600&auto=format&fit=crop" 
  },
  { 
    id: 5, 
    name: "ProColors Painting", 
    category: "Painting", 
    rating: 4.8, 
    reviews: 130, 
    location: "Karachi", 
    price: "Rs. 1,800", 
    image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=600&auto=format&fit=crop" 
  },
  { 
    id: 6, 
    name: "FixOra IT Repair", 
    category: "Computer Repair", 
    rating: 4.7, 
    reviews: 90, 
    location: "Karachi", 
    price: "Rs. 1,500", 
    image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?q=80&w=600&auto=format&fit=crop" 
  }
];

// Dynamically Render Provider Cards
function renderProviders(data) {
  const grid = document.getElementById('providersGrid');
  if (!grid) return; // Safeguard if element not found
  
  grid.innerHTML = '';
  data.forEach(p => {
    grid.innerHTML += `
      <div class="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between">
        <div>
          <img src="${p.image}" alt="${p.name}" class="w-full h-36 object-cover">
          <div class="p-3">
            <h3 class="font-bold text-slate-900 text-xs">${p.name}</h3>
            <div class="flex items-center gap-1 text-[10px] text-amber-500 font-semibold mt-1">
              <i class="fa-solid fa-star"></i> ${p.rating} <span class="text-slate-400">(${p.reviews})</span>
            </div>
            <div class="text-[10px] text-slate-500 mt-0.5">
              <i class="fa-solid fa-location-dot"></i> ${p.location}
            </div>
            <div class="mt-2 text-[10px] text-slate-500">
              Starting from <span class="font-bold text-slate-800">${p.price}</span>
            </div>
          </div>
        </div>
        <div class="p-3 pt-0">
          <button class="block w-full text-center bg-[#0A2540] hover:bg-blue-900 text-white text-[11px] font-semibold py-1.5 rounded-lg transition">
            Book Service
          </button>
        </div>
      </div>
    `;
  });
}

// Initial setup on Page Load
document.addEventListener('DOMContentLoaded', () => {
  // Only execute if providersGrid exists (Services Page)
  if (document.getElementById('providersGrid')) {
    renderProviders(providers);

    const categoryBtns = document.querySelectorAll('#categoryButtons .category-btn');
    categoryBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        categoryBtns.forEach(b => b.classList.remove('active'));
        const target = e.currentTarget;
        target.classList.add('active');

        const cat = target.getAttribute('data-category');
        if (cat === 'All') {
          renderProviders(providers);
        } else {
          renderProviders(providers.filter(p => p.category === cat));
        }
      });
    });
  }
});

// Contact Form Handler
function handleContactSubmit(event) {
  event.preventDefault();
  const msg = document.getElementById('contactSuccessMsg');
  if (msg) {
    msg.classList.remove('hidden');
    setTimeout(() => {
      document.getElementById('contactForm').reset();
      msg.classList.add('hidden');
    }, 3000);
  }
}