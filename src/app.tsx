import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import CardRegistration from "@/pages/card-registration/card-registration";

export function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/card-registration" replace />} />
      <Route path="/card-registration" element={<CardRegistration />} />
      <Route path="*" element={<Navigate to="/card-registration" replace />} />
    </Routes>
  );
}
