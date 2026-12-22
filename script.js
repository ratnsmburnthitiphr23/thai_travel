
const places = [
    {
        name: "เกาะพีพี",
        province: "กระบี่",
        type: "ทะเล",
        detail: "ทะเลสวย น้ำใส และชายหาดที่งดงาม"
    },
    {
        name: "หาดไร่เลย์",
        province: "กระบี่",
        type: "ทะเล",
        detail: "ชายหาดที่มีภูเขาหินปูนล้อมรอบ"
    },
    {
        name: "ดอยอินทนนท์",
        province: "เชียงใหม่",
        type: "ภูเขา",
        detail: "ยอดดอยที่สูงที่สุดในประเทศไทย"
    },
    {
        name: "ดอยสุเทพ",
        province: "เชียงใหม่",
        type: "ภูเขา",
        detail: "จุดชมวิวเมืองเชียงใหม่และวัดพระธาตุ"
    },
    {
        name: "วัดอรุณ",
        province: "กรุงเทพมหานคร",
        type: "วัด",
        detail: "วัดเก่าแก่ริมแม่น้ำเจ้าพระยา"
    },
    {
        name: "วัดพระแก้ว",
        province: "กรุงเทพมหานคร",
        type: "วัด",
        detail: "วัดสำคัญที่มีสถาปัตยกรรมงดงาม"
    }
];

const placesContainer = document.getElementById("placesContainer");
const searchInput = document.getElementById("searchInput");
const noResult = document.getElementById("noResult");

function displayPlaces(data) {
    placesContainer.innerHTML = "";

    if (data.length === 0) {
        noResult.style.display = "block";
        return;
    }

    noResult.style.display = "none";

    data.forEach(place => {
        const card = document.createElement("div");
        card.className = "place-card";

        card.innerHTML = `
            <h3>${place.name}</h3>
            <p>จังหวัด: ${place.province}</p>
            <p>ประเภท: ${place.type}</p>
            <p>${place.detail}</p>
        `;

        placesContainer.appendChild(card);
    });
}

function filterPlaces(type) {
    if (type === "ทั้งหมด") {
        displayPlaces(places);
    } else {
        const filtered = places.filter(place => place.type === type);
        displayPlaces(filtered);
    }

    searchInput.value = "";
}

function searchPlaces() {
    const keyword = searchInput.value.toLowerCase();

    const filtered = places.filter(place =>
        place.name.toLowerCase().includes(keyword) ||
        place.province.toLowerCase().includes(keyword)
    );

    displayPlaces(filtered);
}

searchInput.addEventListener("input", searchPlaces);

displayPlaces(places);
