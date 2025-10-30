// src/pages/Docs.jsx
import React, { useState } from "react";
import Alert from "./Alert";
import Button from "./Button";
import Card from "./Card";
import Modal from "./Modal";
import Input from "./Input";




export default function Page() {
  const [modalOpen, setModalOpen] = useState(false);
  const [alert, setAlert] = useState(null);

  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-50 p-8 relative">
      <h1 className="text-3xl font-bold mb-8 text-center text-gray-800">
        Tak 5
      </h1>

      {/* Buttons */}
      <section className="flex flex-wrap justify-center gap-2 mb-8">
        <Button color="blue">Default</Button>
        <Button color="green">Success</Button>
        <Button color="red" onClick={() => setAlert("This is an alert!")}>
          Alert
        </Button>
        <Button color="yellow">Warning</Button>
        <Button color="purple" onClick={() => setModalOpen(true)}>Open Modal</Button>
        <Button color="dark">Dark</Button>
        <Button color="light">Light</Button>
      </section>

      {/* Inputs */}
      <section className="flex flex-col items-center mb-8 w-full">
        <Input label="Username" required placeholder="Enter your name" />
        <Input label="Email" placeholder="Enter your email" error="Invalid email" />
        <Input label="Password" type="password" success="Looks good!" placeholder="Enter password" />
      </section>

      {/* Cards */}
      <section className="flex flex-col items-center mb-8">
        <Card image="https://via.placeholder.com/300" title="Sample Product">
          <p className="mb-3">$29.99</p>
          <Button color="green">Add to Cart</Button>
        </Card>
      </section>

      {/* Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)}>
        <h2 className="text-xl font-bold mb-4 text-gray-800">This is a Modal</h2>
        <p className="text-gray-600">You can put any content inside here!</p>
        <div className="mt-4 flex justify-center">
          <Button color="light" onClick={() => setModalOpen(false)}>Close</Button>
        </div>
      </Modal>

      {/* Alert at top */}
      {alert && (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-sm">
          <Alert type="error" message={alert} onClose={() => setAlert(null)} />
        </div>
      )}
    </div>
  );
}

