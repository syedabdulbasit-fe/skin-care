document.body.classList.add("page-enter");

// HEADER
const header = document.getElementById("header");

if(header){
header.innerHTML = `
<div class="topbar">A LITTLE LUXURY IN EVERYDAY LIFE</div>
<header class="site-header">
<nav class="navbar container">
<a href="index.html" class="brand">ÉLORA<span>.</span></a>
<ul class="nav-links" id="navLinks">
<li><a href="index.html">Home</a></li>
<li><a href="about.html">Our Story</a></li>
<li><a href="shop.html">Collection</a></li>
<li><a href="ritual.html">Glow Identity</a></li>
<li><a href="contact.html">Contact</a></li>
</ul>
<div class="nav-right">
<a href="shop.html" class="nav-cart">BAG <span class="cart-count">0</span></a>
<button class="menu-toggle" id="menuToggle" aria-label="Toggle menu">☰</button>
</div>
</nav>
</header>`;

const currentPage = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".nav-links a").forEach(link=>{
if(link.getAttribute("href")===currentPage) link.classList.add("active");
});
}

// FOOTER
const footer = document.getElementById("footer");

if(footer){
footer.innerHTML=`
<footer class="site-footer">
<div class="container">
<div class="footer-grid">
<div>
<a href="index.html" class="footer-brand">ÉLORA<span>.</span></a>
<p>Thoughtful beauty. Intentional rituals. A softer approach to everyday skincare.</p>
</div>
<div><h3>Explore</h3><a href="index.html">Home</a><a href="about.html">Our Story</a><a href="shop.html">Collection</a></div>
<div><h3>Discover</h3><a href="ritual.html">Glow Identity</a><a href="contact.html">Contact</a></div>
<div><h3>Connect</h3><a href="#">Instagram</a><a href="#">Pinterest</a><a href="#">Facebook</a></div>
</div>
<div class="footer-bottom">
<span>© 2026 ÉLORA. All Rights Reserved.</span>
<span>Designed with intention.</span>
</div>
</div>
</footer>`;
}

// MOBILE NAV
document.addEventListener("click",e=>{
if(e.target.closest("#menuToggle")) document.getElementById("navLinks")?.classList.toggle("open");
if(e.target.closest("#navLinks a")) document.getElementById("navLinks")?.classList.remove("open");
});

// CUSTOM AURA CURSOR
if(window.matchMedia("(pointer:fine)").matches){
const dot=document.createElement("div");
const ring=document.createElement("div");
const glow=document.createElement("div");
dot.className="cursor-dot";
ring.className="cursor-ring";
glow.className="cursor-glow";
document.body.append(dot,ring,glow);

let x=innerWidth/2,y=innerHeight/2,rx=x,ry=y,gx=x,gy=y;

document.addEventListener("mousemove",e=>{
x=e.clientX;y=e.clientY;
dot.style.left=x+"px";dot.style.top=y+"px";
});

function animate(){
rx+=(x-rx)*.15;ry+=(y-ry)*.15;
gx+=(x-gx)*.07;gy+=(y-gy)*.07;
ring.style.left=rx+"px";ring.style.top=ry+"px";
glow.style.left=gx+"px";glow.style.top=gy+"px";
requestAnimationFrame(animate);
}
animate();

document.addEventListener("mouseover",e=>{
ring.classList.toggle("hovering",!!e.target.closest("a,button,input,select"));
});
}

// PRODUCTS
const products=[
{id:1,name:"Botanical Face Serum",category:"Skincare",price:2450,image:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700",badge:"Bestseller"},
{id:2,name:"Daily Moisture Cream",category:"Skincare",price:1850,image:"https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=700",badge:"Essential"},
{id:3,name:"Gentle Cleansing Milk",category:"Skincare",price:1550,image:"https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=700",badge:"New"},
{id:4,name:"Rose Facial Oil",category:"Skincare",price:2850,image:"https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=700",badge:"Premium"},
{id:5,name:"Velvet Lip Color",category:"Makeup",price:1350,image:"https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=700",badge:"Popular"},
{id:6,name:"Beauty Brush Collection",category:"Makeup",price:2200,image:"https://images.unsplash.com/photo-1457972729786-0411a3b2b626?w=700",badge:"New"},
{id:7,name:"Signature Beauty Set",category:"Cosmetics",price:3900,image:"https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=700",badge:"Featured"},
{id:8,name:"Hydrating Beauty Mist",category:"Cosmetics",price:1750,image:"https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=700",badge:"Essential"}
];

const productContainer=document.getElementById("shopProducts");
let activeCategory="All";

function renderShop(){
if(!productContainer)return;
const search=document.getElementById("shopSearch")?.value.toLowerCase()||"";
const sort=document.getElementById("sortProducts")?.value||"default";

let visible=products.filter(p=>
(activeCategory==="All"||p.category===activeCategory)&&
(p.name.toLowerCase().includes(search)||p.category.toLowerCase().includes(search))
);

if(sort==="low")visible.sort((a,b)=>a.price-b.price);
if(sort==="high")visible.sort((a,b)=>b.price-a.price);

productContainer.innerHTML="";
const count=document.getElementById("shopCount");
if(count)count.textContent=visible.length+" products";

if(!visible.length){
productContainer.textContent="No products found. Try another search.";
return;
}

visible.forEach(p=>{
const card=document.createElement("article");
card.className="product-card";
card.innerHTML=`
<div class="product-photo">
<img src="${p.image}" alt="${p.name}" loading="lazy">
<span class="product-badge">${p.badge}</span>
<button class="quick-add" data-add="${p.id}">ADD TO BAG — Rs. ${p.price.toLocaleString("en-PK")}</button>
</div>
<div class="product-info">
<h3>${p.name}</h3><p>${p.category}</p>
<p class="price">Rs. ${p.price.toLocaleString("en-PK")}</p>
</div>`;
productContainer.appendChild(card);
});
}

renderShop();

document.querySelectorAll(".filter-btn").forEach(btn=>{
btn.addEventListener("click",()=>{
document.querySelectorAll(".filter-btn").forEach(b=>b.classList.remove("active"));
btn.classList.add("active");
activeCategory=btn.dataset.category;
renderShop();
});
});

document.getElementById("shopSearch")?.addEventListener("input",renderShop);
document.getElementById("sortProducts")?.addEventListener("change",renderShop);

// SHOPPING BAG
function getCart(){
try{return JSON.parse(localStorage.getItem("eloraCart"))||[];}
catch{return [];}
}

function updateCartCount(){
const total=getCart().reduce((sum,item)=>sum+item.quantity,0);
document.querySelectorAll(".cart-count").forEach(el=>el.textContent=total);
}

document.addEventListener("click",e=>{
const button=e.target.closest("[data-add]");
if(!button)return;

const product=products.find(p=>p.id===Number(button.dataset.add));
if(!product)return;

const cart=getCart();
const existing=cart.find(item=>item.id===product.id);

if(existing)existing.quantity++;
else cart.push({id:product.id,name:product.name,price:product.price,quantity:1});

localStorage.setItem("eloraCart",JSON.stringify(cart));
updateCartCount();

const old=button.textContent;
button.textContent="ADDED TO BAG ✓";
setTimeout(()=>button.textContent=old,1200);
});

updateCartCount();

// HOME FEATURED PRODUCTS
const homeProducts=document.getElementById("homeProducts");

if(homeProducts){
products.slice(0,4).forEach(p=>{
const card=document.createElement("article");
card.className="product-card";
card.innerHTML=`
<div class="product-photo">
<img src="${p.image}" alt="${p.name}" loading="lazy">
<span class="product-badge">${p.badge}</span>
<a href="shop.html" class="quick-add" style="text-align:center">EXPLORE COLLECTION →</a>
</div>
<div class="product-info">
<h3>${p.name}</h3><p>${p.category}</p>
<p class="price">Rs. ${p.price.toLocaleString("en-PK")}</p>
</div>`;
homeProducts.appendChild(card);
});
}

// GLOW IDENTITY QUIZ
const quizSteps=document.querySelectorAll(".quiz-step");
let currentStep=0;
const answers={};

function showStep(index){
quizSteps.forEach((step,i)=>step.classList.toggle("active",i===index));
const progress=document.getElementById("quizProgress");
if(progress)progress.style.width=((index+1)/quizSteps.length)*100+"%";
}

document.querySelectorAll(".quiz-option").forEach(button=>{
button.addEventListener("click",()=>{
const parent=button.closest(".quiz-step");
parent.querySelectorAll(".quiz-option").forEach(b=>b.classList.remove("selected"));
button.classList.add("selected");
answers[button.dataset.question]=button.dataset.answer;
});
});

document.getElementById("quizNext")?.addEventListener("click",()=>{
if(!quizSteps[currentStep].querySelector(".selected")){
alert("Please select an option first.");
return;
}
if(currentStep<quizSteps.length-1){
currentStep++;
showStep(currentStep);
}else showQuizResult();
});

document.getElementById("quizBack")?.addEventListener("click",()=>{
if(currentStep>0){currentStep--;showStep(currentStep);}
});

function showQuizResult(){
const steps=document.getElementById("quizSteps");
const result=document.getElementById("quizResult");
if(!steps||!result)return;

steps.style.display="none";
result.style.display="block";

const routine=[];
const skin=answers.skin;
const goal=answers.goal;
const time=answers.time;

if(skin==="dry")routine.push("Gentle cleanser","Moisturizing cream");
else if(skin==="oily")routine.push("Gentle gel cleanser","Lightweight moisturizer");
else if(skin==="combination")routine.push("Balanced cleanser","Lightweight hydration");
else routine.push("Gentle cleanser","Daily moisturizer");

routine.push("Broad-spectrum SPF 30+ sunscreen in the morning");

if(goal==="glow")routine.push("Optional vitamin C product");
if(goal==="comfort")routine.push("Fragrance-free soothing moisturizer");
if(goal==="hydration")routine.push("Optional hydrating serum");
if(time==="simple")routine.push("Keep the routine simple and consistent");
else routine.push("Introduce one optional product at a time");

document.getElementById("resultTitle").textContent="Your Ritual, Your Way";
document.getElementById("resultText").textContent="Based on your preferences, here is a simple starting routine. This is a general beauty guide, not a medical skin assessment.";

const list=document.getElementById("resultRoutine");
list.innerHTML="";
routine.forEach((item,i)=>{
const p=document.createElement("p");
p.textContent=(i+1)+". "+item;
list.appendChild(p);
});
}

document.getElementById("restartQuiz")?.addEventListener("click",()=>{
currentStep=0;
Object.keys(answers).forEach(key=>delete answers[key]);
document.querySelectorAll(".quiz-option").forEach(b=>b.classList.remove("selected"));
document.getElementById("quizSteps").style.display="block";
document.getElementById("quizResult").style.display="none";
showStep(0);
});

// CONTACT FORM - DEMO ONLY
document.getElementById("contactForm")?.addEventListener("submit",e=>{
e.preventDefault();
const form=e.target;
const name=form.elements.name.value.trim();
const email=form.elements.email.value.trim();
const message=form.elements.message.value.trim();
const status=document.getElementById("contactStatus");

if(!name||!email||!message){
status.textContent="Please complete all fields.";
return;
}

if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
status.textContent="Please enter a valid email address.";
return;
}

status.textContent="Thank you! Your demo message has been validated.";
form.reset();
});
const toggle = document.getElementById("chat-toggle");
const windowBox = document.getElementById("chat-window");
const closeBtn = document.getElementById("close-chat");

const form = document.getElementById("chat-form");
const input = document.getElementById("user-input");
const messages = document.getElementById("chat-messages");
const sendBtn = document.getElementById("send-btn");

// Welcome time
document.getElementById("welcome-time").textContent =
    new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
    });

// Open chatbot
toggle.addEventListener("click", () => {
    windowBox.classList.add("active");
    input.focus();
});

// Close chatbot
closeBtn.addEventListener("click", () => {
    windowBox.classList.remove("active");
});

// Close with Escape
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        windowBox.classList.remove("active");
    }
});

// Add message
function addMessage(text, sender) {

    const message = document.createElement("div");

    message.classList.add("message");

    if (sender === "user") {
        message.classList.add("user-message");
    } else {
        message.classList.add("bot-reply");
    }

    message.textContent = text;

    messages.appendChild(message);

    messages.scrollTop = messages.scrollHeight;
}

// Typing animation
function showTyping() {

    const typing = document.createElement("div");

    typing.className = "typing";

    typing.id = "typing-indicator";

    typing.innerHTML = `
        <span></span>
        <span></span>
        <span></span>
    `;

    messages.appendChild(typing);

    messages.scrollTop = messages.scrollHeight;
}

// Remove typing animation
function removeTyping() {

    const typing = document.getElementById("typing-indicator");

    if (typing) {
        typing.remove();
    }
}

// Chatbot replies
function getBotReply(message) {

    const text = message.toLowerCase().trim();

    // Greetings
    if (/^(hello|hi|hey|assalamualaikum)\b/i.test(text)) {
        return "Hello! Welcome to ÉLORA. 💗 How can I help you today?";
    }

    // Products
    if (/product|shop|collection|catalog|available|items/.test(text)) {
        return "ÉLORA offers a beautiful collection of skincare, cosmetics and makeup products. Visit our Shop page to explore our collection! 🛍️";
    }

    // Skincare
    if (/skin care|skincare|skin routine|skin/.test(text)) {
        return "We are happy to help! 💗 For a basic skincare routine, consider a gentle cleanser, moisturizer and sunscreen. What is your skin type: oily, dry or combination?";
    }

    // Oily skin
    if (/oily/.test(text)) {
        return "For oily skin, lightweight, oil-free and non-comedogenic products may be suitable. Explore our skincare collection!";
    }

    // Dry skin
    if (/dry skin|dryness/.test(text)) {
        return "For dry skin, look for gentle cleansers and hydrating moisturizers. Don't forget daily sunscreen!";
    }

    // Acne
    if (/acne|pimple|breakout/.test(text)) {
        return "For acne-prone skin, consider gentle, non-comedogenic skincare. Avoid introducing too many active ingredients at once.";
    }

    // Sunscreen
    if (/sunscreen|sun screen|spf/.test(text)) {
        return "Sunscreen helps protect your skin from UV damage. Look for broad-spectrum SPF 30 or higher and reapply as directed. ☀️";
    }

    // Makeup
    if (/makeup|foundation|lipstick|mascara|blush/.test(text)) {
        return "Explore our makeup collection for beauty essentials! 💄 Visit the Shop page to check available products.";
    }

    // Delivery
    if (/delivery|shipping|deliver|parcel|shipping charges/.test(text)) {
        return "We'd love to help with your delivery questions! Please check our Delivery Policy page for available delivery areas, charges and estimated times.";
    }

    // Price
    if (/price|cost|expensive|cheap|discount|offer/.test(text)) {
        return "You can find the latest prices and available discounts on our Shop page. For a specific product price, please contact our support team.";
    }

    // Order
    if (/order|track|tracking|purchase/.test(text)) {
        return "For order-related assistance, please contact our customer support team with your order number.";
    }

    // Returns
    if (/return|exchange|refund/.test(text)) {
        return "For return and exchange information, please visit our Returns Policy page.";
    }

    // Payment
    if (/payment|cash on delivery|cod|pay/.test(text)) {
        return "For available payment methods, please check our Payment Policy or contact our customer support team.";
    }

    // Contact
    if (/contact|support|customer service|help/.test(text)) {
        return "We're happy to assist you! Please visit our Contact Us page to find our customer support details. 💗";
    }

    // Thanks
    if (/thank|thanks/.test(text)) {
        return "You're most welcome! Thank you for choosing ÉLORA. Have a beautiful day! ✨";
    }

    // Goodbye
    if (/bye|goodbye/.test(text)) {
        return "Goodbye! Thank you for visiting ÉLORA. We hope to see you again! 💗";
    }

    // Default
    return "Thank you for contacting ÉLORA! I couldn't find an exact answer to your question. Please contact our customer support team for further assistance. 💗";
}

// Send message function
function sendMessage(message) {

    message = message.trim();

    if (!message) return;

    // Display user message
    addMessage(message, "user");

    input.value = "";

    sendBtn.disabled = true;

    // Show typing
    showTyping();

    // Generate reply
    setTimeout(() => {

        removeTyping();

        const reply = getBotReply(message);

        addMessage(reply, "bot");

        sendBtn.disabled = false;

        messages.scrollTop = messages.scrollHeight;

        input.focus();

    }, 900);
}

// Form submit
form.addEventListener("submit", (e) => {

    e.preventDefault();

    sendMessage(input.value);

});

// Quick questions
document.querySelectorAll(".quick-questions button")
    .forEach(button => {

        button.addEventListener("click", () => {

            const question = button.dataset.question;

            const questions = {

                products: "Show me your products",

                delivery: "What are your delivery details?",

                skincare: "I need skincare help",

                returns: "What is your return policy?"

            };

            sendMessage(questions[question]);

        });

    });