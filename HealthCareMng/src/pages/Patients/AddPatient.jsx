import React, { useState } from "react";
import Input from "../../components/common/Input";
import Card from "../../components/common/Card";
import Button from "../../components/common/Button";
import { addPatient } from "../../services/patients";

const AddPatient = () => {
  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: "",
    contact: "",
    address: "",
    disease: "",
  });

  const [msg, setMsg] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submitHandler = async (e) => {
    e.preventDefault();

    if (!form.name || !form.age || !form.gender || !form.contact) {
      return setMsg("Name, Age, Gender, and Contact are required.");
    }

    await addPatient(form);
    setMsg("Patient registered successfully!");

    setForm({
      name: "",
      age: "",
      gender: "",
      contact: "",
      address: "",
      disease: "",
    });
  };

  return (
    <Card className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Add Patient</h1>

      <form onSubmit={submitHandler}>
        <Input label="Full Name" name="name" value={form.name} onChange={handleChange} />
        <Input label="Age" type="number" name="age" value={form.age} onChange={handleChange} />
        <Input label="Gender" name="gender" value={form.gender} onChange={handleChange} />
        <Input label="Contact Number" name="contact" value={form.contact} onChange={handleChange} />
        <Input label="Address" name="address" value={form.address} onChange={handleChange} />
        <Input label="Disease / Symptoms" name="disease" value={form.disease} onChange={handleChange} />

        {msg && <p className="text-blue-600">{msg}</p>}

        <Button type="submit" variant="primary" className="w-full mt-4">
          Add Patient
        </Button>
      </form>
    </Card>
  );
};

export default AddPatient;
