import React, { useState } from "react";
import Input from "../../components/common/Input";
import Card from "../../components/common/Card";
import Button from "../../components/common/Button";
import { addHistory } from "../../services/history";

const AddHistory = () => {
  const [form, setForm] = useState({
    patientId: "",
    diagnosis: "",
    tests: "",
    medicines: "",
    notes: "",
    date: "",
  });

  const [msg, setMsg] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submitHandler = async (e) => {
    e.preventDefault();

    if (!form.patientId || !form.diagnosis || !form.date) {
      return setMsg("Patient ID, Diagnosis, and Date are required.");
    }

    await addHistory(form);
    setMsg("Medical history added successfully!");

    setForm({
      patientId: "",
      diagnosis: "",
      tests: "",
      medicines: "",
      notes: "",
      date: "",
    });
  };

  return (
    <Card className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Add Medical History</h1>

      <form onSubmit={submitHandler}>
        <Input
          label="Patient ID"
          name="patientId"
          value={form.patientId}
          onChange={handleChange}
        />

        <Input
          label="Diagnosis"
          name="diagnosis"
          value={form.diagnosis}
          onChange={handleChange}
        />

        <Input
          label="Tests (Optional)"
          name="tests"
          value={form.tests}
          onChange={handleChange}
        />

        <Input
          label="Medicines (Optional)"
          name="medicines"
          value={form.medicines}
          onChange={handleChange}
        />

        <Input
          label="Date"
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
        />

        <textarea
          name="notes"
          placeholder="Additional notes..."
          className="border border-gray-300 rounded-md p-3 w-full mt-3 h-28"
          value={form.notes}
          onChange={handleChange}
        ></textarea>

        {msg && <p className="text-blue-600 mt-3">{msg}</p>}

        <Button className="w-full mt-4" variant="primary" type="submit">
          Save History
        </Button>
      </form>
    </Card>
  );
};

export default AddHistory;
