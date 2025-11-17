import React, { useState } from "react";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import Card from "../../components/common/Card";
import { addAppointment } from "../../services/appointments";

const BookAppointment = () => {
  const [form, setForm] = useState({
    patient: "",
    doctor: "",
    date: "",
    time: "",
  });

  const [msg, setMsg] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submitHandler = async (e) => {
    e.preventDefault();

    if (!form.patient || !form.doctor || !form.date || !form.time) {
      return setMsg("All fields are required.");
    }

    await addAppointment(form);
    setMsg("Appointment booked successfully!");
    setForm({ patient: "", doctor: "", date: "", time: "" });
  };

  return (
    <Card className="max-w-lg mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Book Appointment</h1>

      <form onSubmit={submitHandler}>
        <Input label="Patient Name" name="patient" value={form.patient} onChange={handleChange} />
        <Input label="Doctor Name" name="doctor" value={form.doctor} onChange={handleChange} />
        <Input label="Date" type="date" name="date" value={form.date} onChange={handleChange} />
        <Input label="Time" type="time" name="time" value={form.time} onChange={handleChange} />

        {msg && <p className="text-blue-600 mb-3">{msg}</p>}

        <Button type="submit" variant="primary" className="w-full">
          Book Appointment
        </Button>
      </form>
    </Card>
  );
};

export default BookAppointment;
