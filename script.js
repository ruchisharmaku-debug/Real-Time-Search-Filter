
const cardData = [
{
    id:101,
    title:"User 101",
    desc:"Web Development and Design Insights.",
    img:"https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800"
},
{
    id:102,
    title:"User 102",
    desc:"Cyber Security and Network Protocols.",
    img:"https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=400&auto=format&fit=crop"
},
{
    id:103,
    title:"User 103",
    desc:"Artificial Intelligence and Deep Learning.",
    img:"https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=400&auto=format&fit=crop"
},
{
    id:104,
    title:"User 104",
    desc:"Full Stack Applications and Cloud Services.",
    img:"https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=400&auto=format&fit=crop"
},
{
    id:105,
    title:"User 105",
    desc:"Data Science and Visual Analytics.",
    img:"https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=400&auto=format&fit=crop"
},
{
    id:106,
    title:"User 106",
    desc:"Embedded Systems and Automation.",
    img:"https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=400&auto=format&fit=crop"
},
{
    id:107,
    title:"User 107",
    desc:"Mobile App Development Frameworks.",
    img:"https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=400&auto=format&fit=crop"
}
];

const container = document.querySelector(".cards-container");
const searchInput = document.querySelector("#search");

function showcardData(arr){

    container.innerHTML = "";

    arr.forEach(function(carddata){

        const card = document.createElement("div");
        card.classList.add("card");

        const bgImg = document.createElement("img");
        bgImg.src = carddata.img;
        bgImg.classList.add("bg-img");

        const blurredLayer = document.createElement("div");
        blurredLayer.classList.add("blurred-layer");

        blurredLayer.style.backgroundImage =
        `url(${carddata.img})`;

        const content = document.createElement("div");
        content.classList.add("content");

        const heading = document.createElement("h3");
        heading.textContent = carddata.title;

        const paragraph = document.createElement("p");
        paragraph.textContent = carddata.desc;

        content.appendChild(heading);
        content.appendChild(paragraph);

        card.appendChild(bgImg);
        card.appendChild(blurredLayer);
        card.appendChild(content);

        container.appendChild(card);
    });
}

showcardData(cardData);

searchInput.addEventListener("input", function(){

    const value = this.value.toLowerCase();

    const filteredData = cardData.filter(card =>
        card.title.toLowerCase().includes(value)
    );

    showcardData(filteredData);
});