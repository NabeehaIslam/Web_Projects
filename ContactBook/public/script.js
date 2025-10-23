let editingContactId = null; // globally track which contact is being edited

document.getElementById('form').addEventListener("submit",async function (e){
e.preventDefault()

const name=document.getElementById("Name").value
const phone=document.getElementById("Contact").value

const response=await fetch("/contacts",{
  method:"Post",
  headers: { 'Content-Type': 'application/json' },
  body:JSON.stringify({name,phone})
})

let data=await response.json()
alert("contact added " || data.message)


e.target.reset()
 fetchContacts();
})

 async function fetchContacts (){
  
  let response=await fetch("/contacts")
 const contacts=await response.json()
const list=document.getElementById("contactList")
list.innerHTML=" "
 contacts.forEach(element => {
  let li=document.createElement("li")
  li.innerHTML=` ${element.name} - ${element.phone} <br> <button onclick="deleteContact('${element._id}')">Delete</button>
  <br>  <br>
  <button onclick="editContact('${element._id}', '${element.name}', '${element.phone}')">Edit</button>`
  list.appendChild(li)
  
 
 });

 }

async function deleteContact (id){
let response=await fetch(`/contacts/${id}`,  { method: 'DELETE' })
  fetchContacts();
}


function editContact(id, currentName, currentPhone) {
  editingContactId = id;
  document.getElementById('editName').value = currentName;
  document.getElementById('editPhone').value = currentPhone;
  document.getElementById('editForm').style.display = 'block';
}

async function submitEdit() {
  const name = document.getElementById('editName').value;
  const phone = document.getElementById('editPhone').value;

  await fetch(`/contacts/${editingContactId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, phone })
  });

  // Hide the form, clear id, and reload
  editingContactId = null;
  document.getElementById('editForm').style.display = 'none';
  fetchContacts(); // refresh list
}

  fetchContacts();

// document.getElementById('form').addEventListener('submit', async function (e) {
//   e.preventDefault(); // Prevent page reload

//   const name = document.getElementById('Name').value;
//   const phone = document.getElementById('Contact').value;


//   console.log(document.getElementById('Contact'));

  
//   const response = await fetch('/contacts', {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify({ name, phone })
//   });

//   const data = await response.json();
//   alert(data.message || 'Contact added');

//   // Optional: clear form and refresh contact list
//   e.target.reset();
//   fetchContacts();
// });



// async function fetchContacts() {
//   const res = await fetch('/contacts');
//   const contacts = await res.json();

//   const list = document.getElementById('contactList');
//   list.innerHTML = '';

//   contacts.forEach(contact => {
//     const li = document.createElement('li');
//     li.innerHTML = `
//       ${contact.name} - ${contact.phone} 
//       <button onclick="deleteContact('${contact._id}')">Delete</button>
//     `;
//     list.appendChild(li);
//   });
// }

// async function deleteContact(id) {
//   await fetch(`/contacts/${id}`, { method: 'DELETE' });
//   fetchContacts(); // Refresh after delete
// }

// // Fetch on page load
// fetchContacts();
