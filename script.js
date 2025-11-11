// Header scroll handling
(function(){
  const header = document.getElementById('site-header')
  const mobileBtn = document.getElementById('mobile-menu-button')
  const mobileMenu = document.getElementById('mobile-menu')
  let mobileOpen = false

  function onScroll(){
    if(window.scrollY>50){
      header.classList.add('bg-slate-950/95','backdrop-blur-md','shadow-lg')
    } else {
      header.classList.remove('bg-slate-950/95','backdrop-blur-md','shadow-lg')
    }
  }
  window.addEventListener('scroll', onScroll)
  onScroll()

  mobileBtn.addEventListener('click', ()=>{
    mobileOpen = !mobileOpen
    mobileMenu.classList.toggle('hidden', !mobileOpen)
  })

  // Featured items
  const featuredItems = [
    {id:1,name:'Supreme Burger',image:'assets/premium-burger.png',price:'R149',description:'Handcrafted beef patty with premium toppings'},
    {id:2,name:'Crispy Chicken',image:'assets/crispy-fried-chicken.png',price:'R129',description:'Golden fried chicken with special sauce'},
    {id:3,name:'Spicy Combo',image:'assets/spicy-food-combo.png',price:'R169',description:'Our hottest meal combination'},
    {id:4,name:'Pizza Delight',image:'assets/gourmet-pizza.png',price:'R139',description:'Authentic Italian-inspired pizza'},
  ]

  const featuredGrid = document.getElementById('featured-grid')
  featuredItems.forEach((item,idx)=>{
    const div = document.createElement('div')
    div.className = 'food-card group'
    div.innerHTML = `
      <div class="food-card-image relative h-48 sm:h-64">
        <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
        <div class="absolute top-2 sm:top-3 right-2 sm:right-3 bg-yellow-400 text-slate-900 px-2 sm:px-3 py-1 rounded-full font-bold text-xs sm:text-sm">${item.price}</div>
      </div>
      <div class="p-4 sm:p-6">
        <h3 class="text-base sm:text-xl font-bold mb-2 text-yellow-400">${item.name}</h3>
        <p class="text-slate-300 text-xs sm:text-sm mb-4">${item.description}</p>
        <button class="btn-primary w-full text-xs sm:text-sm py-2">Add to Cart</button>
      </div>
    `
    div.addEventListener('click', ()=>{
      // simple click feedback
      div.classList.add('ring-2','ring-yellow-400')
      setTimeout(()=>div.classList.remove('ring-2','ring-yellow-400'),800)
    })
    featuredGrid.appendChild(div)
  })

  // Menu logic
  const menuData = [
    {category:'Burgers',items:[{name:'Classic Burger',price:'R89',description:'Juicy beef patty with lettuce, tomato, and onion'},{name:'Double Deluxe',price:'R129',description:'Two beef patties with cheese and special sauce'},{name:'Spicy Kick',price:'R119',description:'Fiery burger with jalapenos and hot sauce'}]},
    {category:'Chicken',items:[{name:'Crispy Chicken Sandwich',price:'R109',description:'Golden fried chicken breast'},{name:'Chicken Tenders',price:'R99',description:'Four crispy tenders with dipping sauce'},{name:'Spicy Wings',price:'R119',description:'Six pieces of spicy chicken wings'}]},
    {category:'Sides',items:[{name:'French Fries',price:'R39',description:'Crispy golden fries'},{name:'Onion Rings',price:'R49',description:'Battered and fried onion rings'},{name:'Coleslaw',price:'R29',description:'Fresh and crispy coleslaw'}]},
    {category:'Beverages',items:[{name:'Soft Drink',price:'R29',description:'Coca-Cola products'},{name:'Milkshake',price:'R49',description:'Vanilla, Chocolate, or Strawberry'},{name:'Iced Tea',price:'R29',description:'Freshly brewed iced tea'}]}
  ]

  const menuCategories = document.getElementById('menu-categories')
  const menuItems = document.getElementById('menu-items')
  let activeCategory = 0
  function renderMenu(){
    menuCategories.innerHTML = ''
    menuData.forEach((c,idx)=>{
      const b = document.createElement('button')
      b.className = `px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-semibold transition-all duration-300 whitespace-nowrap text-sm sm:text-base ${activeCategory===idx? 'bg-yellow-400 text-slate-900 scale-105':'bg-slate-800 text-white hover:bg-slate-700'}`
      b.textContent = c.category
      b.addEventListener('click', ()=>{activeCategory=idx;renderMenu()})
      menuCategories.appendChild(b)
    })

    menuItems.innerHTML = ''
    menuData[activeCategory].items.forEach(it=>{
      const row = document.createElement('div')
      row.className = 'menu-item'
      row.innerHTML = `<div class="flex-1 min-w-0"><h3 class="text-base sm:text-lg font-bold text-white mb-1">${it.name}</h3><p class="text-slate-400 text-xs sm:text-sm break-words">${it.description}</p></div><span class="menu-price ml-3 sm:ml-4 flex-shrink-0">${it.price}</span>`
      menuItems.appendChild(row)
    })
  }
  renderMenu()

  // Testimonials
  const testimonials = [
    {name:'Sarah Johnson',role:'Food Blogger',image:'assets/woman-profile.png',message:"The Wilma serves the best burgers I have ever tasted! The quality is unmatched!",rating:5},
    {name:'Mike Chen',role:'Regular Customer',image:'assets/man-profile.png',message:"Amazing food, amazing service. I visit every week and never get disappointed!",rating:5},
    {name:'Emma Davis',role:'Chef',image:'assets/woman-chef-preparing-food.png',message:"Their chicken preparation is professional and delicious. Highly recommended!",rating:5}
  ]
  let activeTest = 0
  const testGrid = document.getElementById('testimonials-grid')

  function renderTestimonials(){
    testGrid.innerHTML = ''
    testimonials.forEach((t,idx)=>{
      const div = document.createElement('div')
      div.className = 'p-8 rounded-xl transition-all duration-300 transform ' + (activeTest===idx? 'bg-gradient-to-br from-yellow-400/20 to-amber-500/20 scale-105 ring-2 ring-yellow-400':'bg-slate-800')
      div.innerHTML = `<div class="flex gap-4 mb-4"><img src="${t.image}" alt="${t.name}" class="w-16 h-16 rounded-full"/><div><h3 class="font-bold text-white">${t.name}</h3><p class="text-yellow-400 text-sm">${t.role}</p></div></div><div class="mb-4">${'★'.repeat(t.rating)}</div><p class="text-slate-300">${t.message}</p>`
      testGrid.appendChild(div)
    })
  }
  renderTestimonials()

  document.getElementById('testimonial-next').addEventListener('click', ()=>{activeTest=(activeTest+1)%testimonials.length;renderTestimonials()})
  document.getElementById('testimonial-prev').addEventListener('click', ()=>{activeTest=(activeTest-1+testimonials.length)%testimonials.length;renderTestimonials()})

  // Contact form
  const contactForm = document.getElementById('contact-form')
  const contactSuccess = document.getElementById('contact-success')
  contactForm.addEventListener('submit', (e)=>{
    e.preventDefault()
    contactSuccess.classList.remove('hidden')
    setTimeout(()=>contactSuccess.classList.add('hidden'),3000)
    contactForm.reset()
  })

})();
