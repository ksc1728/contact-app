import React, { useState } from "react";
import { TextField, Button, Box, Grid } from "@mui/material";
import axios from "axios";


const ContactForm = ({ fetchContacts, selectedContact, clearSelection }) => {
  const [form, setForm] = useState({
    firstName: selectedContact?.firstName || "",
    lastName: selectedContact?.lastName || "",
    email: selectedContact?.email || "",
    phoneNumber: selectedContact?.phoneNumber || "",
    company: selectedContact?.company || "",
    jobTitle: selectedContact?.jobTitle || "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      if (selectedContact) {
        await axios.put(`http://localhost:5000/contacts/${selectedContact._id}`, form);
      } else {
        await axios.post("http://localhost:5000/contacts", form);
      }
      fetchContacts();
      clearSelection();
      setForm({ firstName: "", lastName: "", email: "", phoneNumber: "", company: "", jobTitle: "" });
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <Box style={{padding:"20px"}}>
      <Grid container spacing={2}>
        {["firstName", "lastName", "email", "phoneNumber", "company", "jobTitle"].map((field) => (
          <Grid item xs={6} key={field}>
            <TextField
              fullWidth
              label={field.charAt(0).toUpperCase() + field.slice(1)}
              name={field}
              value={form[field]}
              onChange={handleChange}
            />
          </Grid>
        ))}
        <Grid item xs={12}>
          <Button variant="contained"  onClick={handleSubmit} 
          style={{color:"white",
                  background: "#d16f2e"}}>
            {selectedContact ? "Update Contact" : "Add Contact"}
          </Button>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ContactForm;

