<h1>Contact Manager Web App</h1>

<p>A simple and intuitive contact management system built with React, Express, and MongoDB. This full-stack CRUD application allows users to add, view, update, and delete contact information seamlessly.</p>

<h2>Screenshots</h2>
Here are some screenshots of the deployed app:
<ul>
  <li>Form Page: Users can add or edit contact details.</li>
  <li>Table Page: Displays all contacts with edit/delete actions.</li>
</ul>


<h2>Form Page</h2>
<img width="1200" height="747" alt="image" src="https://github.com/user-attachments/assets/5a16e829-a167-4184-9b5f-a33c756dea8d" />

<h2>Table Page</h2>
<img width="1200" height="716" alt="image" src="https://github.com/user-attachments/assets/5bc31de1-f619-42cd-9cf3-af95234fadfc" />

<h2>Features</h2>
<ul>
  <li>Add Contact: Fill out a form with personal and professional details.</li>
  <li>View Contacts: See all saved contacts in a styled table.</li>
  <li>Edit Contact: Click the edit icon to pre-fill the form and update details.</li>
  <li>Delete Contact: Remove contacts instantly with a single click.</li>
  <li>Live Updates: Table refreshes automatically after any CRUD operation.</li>
</ul>


<h2>Project Structure</h2>
<dl>
  <dt>client/</dt>
  <dd>ContactForm.js</dd>
  <dd>ContactTable.js</dd>
  
  <dt>server/</dt>
  <dd>index.js</dd>
  <dd>model.js</dd>
</dl> 

<h2>Installation steps</h2>

<ol>
  <li>Clone the repository
    <p>git clone https://github.com/ksc1728/contact-app.git</p>
    <p>cd contact-app</p>
  </li>
  <li>Backend Setup
    <p>cd server</p>
    <p>npm install</p>
    <p>node index.js</p>
    <p>Make sure MongoDB is running and update your connection string in index.js.</p>
  </li>
  <li>
    Frontend Setup
    <p>cd client</p>
    <p>npm install</p>
    <p>npm start</p>
  </li>
</ol>

<h2>Acknowledgments</h2>
<ul>
  <li>
    Material UI for elegant UI components
  </li>
  <li>Axios for HTTP requests</li>
  <li>MongoDB Atlas for cloud database hosting</li>
</ul>

<h2>Contact</h2>
For questions or feedback, feel free to reach out via GitHub Issues.
