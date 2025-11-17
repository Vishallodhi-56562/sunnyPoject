// src/pages/Contact.jsx
import React from "react";
import Card from "../components/common/Card";
import Input from "../components/common/Input";
import Button from "../components/common/Button";

const Contact = () => {
  return (
    <div className="min-h-[75vh] p-6 flex justify-center">
      <div className="max-w-4xl w-full animate-fade-in space-y-10">

        {/* Header */}
        <Card padding="p-10">
          <h1 className="text-4xl font-extrabold text-blue-600 text-center mb-4">
            Contact Us
          </h1>
          <p className="text-center text-gray-700 text-lg">
            We're here to help you with anything related to HealthCareMng.  
            Reach out through our support channels or send us a direct message.
          </p>
        </Card>

        {/* Contact Info */}
        <Card padding="p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Support Information
          </h2>

          <div className="space-y-6 text-gray-700">

            {/* Email */}
            <div className="flex items-start gap-4">
              <div className="text-3xl">📧</div>
              <div>
                <p className="font-semibold">Email</p>
                <p className="text-sm">support@healthcaremng.com</p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-4">
              <div className="text-3xl">📞</div>
              <div>
                <p className="font-semibold">Phone</p>
                <p className="text-sm">+91 98765 43210</p>
              </div>
            </div>

            {/* Address */}
            <div className="flex items-start gap-4">
              <div className="text-3xl">📍</div>
              <div>
                <p className="font-semibold">Address</p>
                <p className="text-sm">
                  HealthCareMng HQ,<br />
                  Sector 18, Noida, Uttar Pradesh, India
                </p>
              </div>
            </div>

          </div>
        </Card>

        {/* Message Form */}
        <Card padding="p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Send Us a Message
          </h2>

          <form className="space-y-6">
            <Input label="Name" name="name" placeholder="Enter your name" />

            <Input
              label="Email"
              name="email"
              placeholder="Enter your email"
            />

            <textarea
              name="message"
              placeholder="Write your message..."
              className="w-full p-4 border rounded-lg shadow-sm h-32 focus:ring-2 focus:ring-blue-500 transition"
            ></textarea>

            <Button variant="primary" className="w-full">
              Send Message
            </Button>
          </form>
        </Card>

      </div>
    </div>
  );
};

export default Contact;
