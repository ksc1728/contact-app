import React from "react";
import { Table, TableBody, TableCell, TableHead, TableRow, IconButton } from "@mui/material";
import { Edit, Delete } from "@mui/icons-material";
import axios from "axios";

const ContactsTable = ({ contacts, fetchContacts, editContact }) => {
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/contacts/${id}`);
      fetchContacts();
    } catch (error) {
      console.error(error);
    }
  };
  

  return (
    <Table style={{ padding:"20px" }}>
      
      <TableHead >
        <TableRow style={{ backgroundColor: "#d16f2e" }}> 
          {["First Name", "Last Name", "Email", "Phone", "Company", "Job Title", "Actions"].map((head) => (
            <TableCell
              key={head}
              style={{ color: "white", fontWeight: "bold", textAlign: "center" }}
            >
              {head}
            </TableCell>
          ))}
        </TableRow>
      </TableHead>

      
      <TableBody>
        {contacts.map((contact, index) => (
          <TableRow
            key={contact._id}
            style={{
              backgroundColor: index % 2 === 0 ? "#f5f5f5" : "#ffffff", 
            }}
          >
            {["firstName", "lastName", "email", "phoneNumber", "company", "jobTitle"].map((attr) => (
              <TableCell
                key={attr}
                style={{
                  color: "#333", 
                  textAlign: "center", 
                }}
              >
                {contact[attr]}
              </TableCell>
            ))}
            <TableCell style={{ textAlign: "center" }}>
              
              <IconButton onClick={() => editContact(contact)}>
                <Edit style={{ color: "#2196f3" }} />
              </IconButton>
              <IconButton onClick={() => handleDelete(contact._id)}>
                <Delete style={{ color: "#f44336" }} /> 
              </IconButton>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default ContactsTable;
