let users = [];

const form = document.getElementById("profileForm");

form.addEventListener("submit", function(e) {

    e.preventDefault();

    const file = document.getElementById("photo").files[0];

    if (!file || !file.type.startsWith("image/")) {
        alert("Please select a valid photo.");
        return;
    }

    if (Number(document.getElementById("age").value) < 18) {
        alert("Age must be 18 or above.");
        return;
    }

    const user = {
        name: document.getElementById("name").value,
        age: document.getElementById("age").value,
        gender: document.getElementById("gender").value,
        height: document.getElementById("height").value,
        qualification: document.getElementById("qualification").value,
        occupation: document.getElementById("occupation").value,
        caste: document.getElementById("caste").value,
        status: document.getElementById("status").value,
        city: document.getElementById("city").value,
        photo: URL.createObjectURL(file)
    };

    users.push(user);

    showProfiles();

    form.reset();

    alert("Profile Created Successfully! ❤️");

});

function showProfiles() {

    const search = document.getElementById("search").value.toLowerCase();

    const list = document.getElementById("profileList");

    list.innerHTML = "";

    const filtered = users.filter(user =>
        user.name.toLowerCase().includes(search) ||
        user.city.toLowerCase().includes(search)
    );

    filtered.forEach(user => {

        const card = document.createElement("div");
        card.className = "card";

        const img = document.createElement("img");
        img.src = user.photo;
        img.alt = "Profile Photo";

        const title = document.createElement("h3");
        title.textContent = user.name;

        card.appendChild(img);
        card.appendChild(title);

        [
            "Age: " + user.age,
            "Gender: " + user.gender,
            "Height: " + user.height,
            "Education: " + user.qualification,
            "Occupation: " + user.occupation,
            "Caste: " + user.caste,
            "Status: " + user.status,
            "Location: " + user.city
        ].forEach(value => {

            const p = document.createElement("p");
            p.textContent = value;
            card.appendChild(p);

        });

        list.appendChild(card);

    });

    if (filtered.length === 0) {
        list.textContent = "No profiles found.";
    }

}
