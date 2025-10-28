import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import ContactForm from "./ContactForm";
import ContactsTable from "./ContactsTable";
import axios from "axios";

function App() {
  const [contacts, setContacts] = useState([]);
  const [selectedContact, setSelectedContact] = useState(null);

  const fetchContacts = async () => {
    try {
      const response = await axios.get("http://localhost:5000/contacts");
      setContacts(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  return (
    <Router>
      <div>
        <nav
          style={{
            backgroundColor: "skyblue",
            padding: "10px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            
          }}
        >
          <ul
            style={{
              display: "flex",
              listStyleType: "none",
              gap: "1rem",
              margin: 0,
              padding: 0,
            }}
          >
            <li>
              <Link
                to="/form"
                style={{
                  textDecoration: "none",
                  color: "white",
                  background: "#d16f2e",
                  padding: "8px",
                  borderRadius: "5px",
                }}
              >
                Add Contact
              </Link>
            </li>
            <li>
              <Link
                to="/table"
                style={{
                  textDecoration: "none",
                  color: "white",
                  background: "#d16f2e",
                  padding: "8px",
                  borderRadius: "5px",
                }}
              >
                View Contacts
              </Link>
            </li>
          </ul>
          <div>
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsAQgbiyi4bGGGfLrOoUllP-_oaPgaHoq63w&s"
              alt="Logo"
              style={{ width: "40px", height: "40px", borderRadius: "50%" }}
            />
          </div>
        </nav>
        <Routes>
          <Route
            path="/form"
            element={
              <ContactForm
                fetchContacts={fetchContacts}
                selectedContact={selectedContact}
                clearSelection={() => setSelectedContact(null)}
              />
            }
          />
          <Route
            path="/table"
            element={
              <ContactsTable
                contacts={contacts}
                fetchContacts={fetchContacts}
                editContact={setSelectedContact}
              />
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
