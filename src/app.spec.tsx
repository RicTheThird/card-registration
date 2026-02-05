import React from "react";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { App } from "./app";

describe("App", () => {
  it("renders the card registration page by default", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <App />
      </MemoryRouter>
    );

    expect(screen.getByText(/register card form/i)).toBeInTheDocument();
  });

  it("renders card registration route", () => {
    render(
      <MemoryRouter initialEntries={["/card-registration"]}>
        <App />
      </MemoryRouter>
    );

    expect(screen.getByText(/register card form/i)).toBeInTheDocument();
  });
});
