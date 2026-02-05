import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CardRegistration from "./card-registration";

jest.mock("@/components/header/header", () => {
  return function MockHeader(props: any) {
    return (
      <div>
        <h1>{props.title}</h1>
        <button onClick={props.onMenuClick}>Open menu</button>
      </div>
    );
  };
});

jest.mock("@/components/menu-drawer/menu-drawer", () => {
  return function MockMenuDrawer(props: any) {
    return props.open ? <div>Menu drawer</div> : null;
  };
});

describe("CardRegistration", () => {
  test("submit button is disabled initially", () => {
    render(<CardRegistration />);
    const submit = screen.getByRole("button", { name: /submit/i });
    expect(submit).toBeDisabled();
  });

  test("shows required errors when user types and leaves invalid data", async () => {
    const user = userEvent.setup();
    render(<CardRegistration />);

    const nameInput = screen.getByLabelText(/name on card/i);
    const cardInput = screen.getByLabelText(/card number/i);
    const cvcInput = screen.getByLabelText(/cvc/i);
    const expiryInput = screen.getByLabelText(/expiry/i);

    //trigger invalid states
    await user.type(nameInput, " "); // whitespace only => invalid
    await user.type(cardInput, "1234"); // too short
    await user.type(cvcInput, "1"); // too short
    await user.type(expiryInput, "1"); // not MM/YY

    expect(screen.getByText(/card holder name is required/i)).toBeInTheDocument();
    expect(screen.getByText(/card number is too short/i)).toBeInTheDocument();
    expect(screen.getByText(/cvc is too short/i)).toBeInTheDocument();
    expect(screen.getByText(/use mm\/yy/i)).toBeInTheDocument();
  });

  test("formats card number while typing", async () => {
    const user = userEvent.setup();
    render(<CardRegistration />);

    const cardInput = screen.getByLabelText(/card number/i);

    await user.type(cardInput, "4242424242424242");
    expect((cardInput as HTMLInputElement).value).toBe("4242 4242 4242 4242");
  });

  test("formats expiry while typing", async () => {
    const user = userEvent.setup();
    render(<CardRegistration />);

    const expiryInput = screen.getByLabelText(/expiry/i);

    await user.type(expiryInput, "0129");
    expect((expiryInput as HTMLInputElement).value).toBe("01/29");
  });

  test("enables submit when all fields are valid", async () => {
    const user = userEvent.setup();
    render(<CardRegistration />);

    const nameInput = screen.getByLabelText(/name on card/i);
    const cardInput = screen.getByLabelText(/card number/i);
    const cvcInput = screen.getByLabelText(/cvc/i);
    const expiryInput = screen.getByLabelText(/expiry/i);

    //valid
    await user.type(nameInput, "John Smith");
    await user.type(cardInput, "4242424242424242"); // valid Luhn
    await user.type(cvcInput, "123");
    await user.type(expiryInput, "0129"); // not expired

    const submit = screen.getByRole("button", { name: /submit/i });
    expect(submit).toBeEnabled();
  });

  test("opens menu drawer when header menu button clicked", async () => {
    const user = userEvent.setup();
    render(<CardRegistration />);

    await user.click(screen.getByRole("button", { name: /open menu/i }));
    expect(screen.getByText(/menu drawer/i)).toBeInTheDocument();
  });
});
