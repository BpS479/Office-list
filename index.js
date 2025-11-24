const addBtn = document.getElementById("addStaffBtn");
const searchBtn = document.getElementById("search");
let people = [];

//read data from localstorage when page is loaded

document.addEventListener('DOMContentLoaded', () => {
    loadPeopleFromStorage();
    showList();
});
// search 
function search() {
    const searchName = document.getElementById("byName").value.trim();
    const searchAge = document.getElementById("byAge").value.trim();
    let result = people.find(person => person.uName.toLowerCase() === searchName.toLowerCase() && person.uAge === searchAge);
    if (result) {
        document.getElementById("searchName").textContent = result.uName;
        document.getElementById("searchAge").textContent = result.uAge;
        document.getElementById("searchPosition").textContent = result.uPosition;
        document.getElementById("searchSalary").textContent = result.uSalary;
        document.getElementById("searchAddress").textContent = result.uAddress;
        document.getElementById("searchID").textContent = result.id;
    } else {
        alert("No matching staff found");
    }
}
 
searchBtn.addEventListener('click', search);
// add staff when click add button
addBtn.addEventListener('click', addPerson);

// delete all staff when click delete all button
document.getElementById("deleteAllBtn").addEventListener('click', deleteAll);

// function add person
function addPerson() {
    const nameInput = document.getElementById("name").value.trim();
    const ageInput = document.getElementById("age").value.trim();
    const position = document.getElementById("position").value.trim();
    const salary = document.getElementById("salary").value.trim();
    const address = document.getElementById("address").value.trim();

    if (!nameInput) {
        alert('Please enter name');
        nameInput.focus();
        return;
    }
    if (!ageInput) {
        alert('Age is needed');
        ageInput.focus();
        return;
    }
    if (!position) {
        alert('Position is needed');
        ageInput.focus();
        return;
    }
    if (!salary) {
        alert('Salary is needed');
        ageInput.focus();
        return;
    }
    if (!address) {
        alert('Address is needed');
        ageInput.focus();
        return;
    }

    // create new object
    const newPerson = {
        id: Date.now(),
        uName: nameInput,
        uAge: ageInput,
        uPosition: position,
        uSalary: salary,
        uAddress: address
    }
    people.push(newPerson);

    // store at local storage
    saveToLocal();
    document.getElementById("name").value = "";
    document.getElementById("age").value = "";
    document.getElementById("position").value = "";
    document.getElementById("salary").value = "";
    document.getElementById("address").value = "";
    alert("successfully added");
    // show list
    showList();
    // clear input fields

    alert("successfully added");
}

// delete one person
function deletePerson(id) {
    if(confirm("Are you sure to delete this person?")) {
        people = people.filter(person => person.id !== id);
        saveToLocal();
        showList();
    }
}
// delete the whole list
function deleteAll() {
    if(confirm("Are you sure to delete all staff?")) {
        people = [];
        saveToLocal();
        showList();
        alert("Cleared all lists");
    }   
}

// function to store at local storage
function saveToLocal() {
    localStorage.setItem("myPeople", JSON.stringify(people));
}

// function to read data from local storage
function loadPeopleFromStorage() {
    const storedPeople = localStorage.getItem("myPeople");
    if (storedPeople) {
        // important here : insert parsed json string into people array
        people = JSON.parse(storedPeople);
    }
}
// function to show List
function showList() {
    const listContainer = document.querySelector(".listContainer");
    if (people.length === 0) {
        listContainer.innerHTML = "<p>ဝန်ထမ်းများမရှိပါ</p>";
        return;
    }
    listContainer.innerHTML = "";

    people.forEach(person => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <p class="person-name">${person.uName} </p>
            <p>အသက်: ${person.uAge} </p>
            <p>အလုပ်အကိုင်/ရာထူး : ${person.uPosition} </p>
            <p>ဝင်ငွေ/လစာ : ${person.uSalary} </p>
            <p>လိပ်စာ : ${person.uAddress} </p>
            <p>ID : ${person.id} </p>
            
            <button onclick="deletePerson(${person.id})">Delete</button>
        ` ;
        listContainer.appendChild(card);
    });
}
