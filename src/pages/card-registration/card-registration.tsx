import React, { useState } from "react";
import Header from "@/components/header/header";
import MenuDrawer from "@/components/menu-drawer/menu-drawer";

function digitsOnly(value: string) {
  return value.replace(/\D/g, "");
}

function formatCardNumber(value: string) {
  const digits = digitsOnly(value).slice(0, 19);
  return digits.replace(/(\d{4})(?=\d)/g, "$1 ").trim();
}

//basic Luhn check for card number
function isValidCardNumber(cardDigits: string) {
  if (cardDigits.length < 12) return false;

  let sum = 0;
  let shouldDouble = false;

  for (let i = cardDigits.length - 1; i >= 0; i--) {
    let digit = Number(cardDigits[i]);
    if (Number.isNaN(digit)) return false;

    if (shouldDouble) {
      digit = digit * 2;
      if (digit > 9) digit -= 9;
    }

    sum += digit;
    shouldDouble = !shouldDouble;
  }

  return sum % 10 === 0;
}

function formatExpiry(value: string) {
  const digits = digitsOnly(value).slice(0, 4); // MMYY
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

function getExpiryError(expiry: string) {
  const digits = digitsOnly(expiry);
  if (!digits) return "Expiry date is required";
  if (digits.length !== 4) return "Use MM/YY";

  const mm = Number(digits.slice(0, 2));
  const yy = Number(digits.slice(2, 4));

  if (mm < 1 || mm > 12) return "Invalid month";

  const now = new Date();
  const currentYY = Number(String(now.getFullYear()).slice(-2));
  const currentMM = now.getMonth() + 1;

  if (yy < currentYY || (yy === currentYY && mm < currentMM)) return "Card expired";

  return "";
}

export default function CardRegistration() {
  const [menuOpen, setMenuOpen] = useState(false);

  //fields
  const [nameOnCard, setNameOnCard] = useState("");
  const [cvc, setCvc] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");

  //derived variables
  const cardDigits = digitsOnly(cardNumber);
  const cvcDigits = digitsOnly(cvc);

  //validations
  const nameError = (() => {
    if (!nameOnCard.trim()) return "Card holder name is required";
  })(); 

  const cardError = (() => {
    if (!cardNumber) return "Card number is required";
    if (cardDigits.length < 12) return "Card number is too short";
    if (!isValidCardNumber(cardDigits)) return "Card number is invalid";
    return "";
  })();

  const cvcError = (() => {
    if (!cvc) return "CVC is required";
    if (cvcDigits.length < 3) return "CVC is too short";
    if (cvcDigits.length > 4) return "CVC is too long";
    return "";
  })();

  const expiryError = getExpiryError(expiry);

  const canSubmit =
    !nameError &&
    !cardError &&
    !cvcError &&
    !expiryError &&
    nameOnCard.trim() &&
    cardDigits.length > 0 &&
    cvcDigits.length > 0 &&
    expiry.length > 0;

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;

    console.log({
      cardDetails: {
        nameOnCard: nameOnCard.trim(),
        cardNumber: cardDigits,
        cvc: cvcDigits,
        expiry,
      },
    });
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="mx-auto min-h-screen w-full">
        <Header title="Register Card Form" onMenuClick={() => setMenuOpen(true)} />

        <main className="px-5 pb-14 pt-6 max-w-2xl m-auto">
          {/* Card details form */}
          <form onSubmit={onSubmit} className="space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <h3 className="text-sm font-semibold text-slate-900">Card details</h3>
              <div className="mt-4 space-y-4">
                <div>
                  <label htmlFor="nameOnCard" className="block text-sm font-medium text-slate-700">Name on card</label>
                  <input
                    id="nameOnCard"
                    value={nameOnCard}
                    onChange={(e) => setNameOnCard(e.target.value)}
                    autoComplete="cc-name"
                    className={[
                      "mt-1 h-12 w-full rounded-xl border px-4 text-base outline-none",
                      "bg-white text-slate-900 placeholder:text-slate-400",
                      nameError ? "border-red-400 focus:border-red-500" : "border-slate-200 focus:border-slate-400",
                    ].join(" ")}
                  />
                  {nameError ? <p className="mt-1 text-xs text-red-600">{nameError}</p> : null}
                </div>
                <div>
                  <label htmlFor="cardNumber" className="block text-sm font-medium text-slate-700">Card number</label>
                  <input
                    id="cardNumber"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                    placeholder="1234 5678 9012 3456"
                    inputMode="numeric"
                    autoComplete="cc-number"
                    className={[
                      "mt-1 h-12 w-full rounded-xl border px-4 text-base outline-none",
                      "bg-white text-slate-900 placeholder:text-slate-400",
                      cardError ? "border-red-400 focus:border-red-500" : "border-slate-200 focus:border-slate-400",
                    ].join(" ")}
                  />
                  {cardError ? (
                    <p className="mt-1 text-xs text-red-600">{cardError}</p>
                  ) : (
                    <p className="mt-1 text-xs text-slate-500">We only store encrypted payment details.</p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="cvc" className="block text-sm font-medium text-slate-700">CVC</label>
                    <input
                      id="cvc"
                      value={cvc}
                      onChange={(e) => setCvc(digitsOnly(e.target.value).slice(0, 4))}
                      placeholder="123"
                      inputMode="numeric"
                      autoComplete="cc-csc"
                      className={[
                        "mt-1 h-12 w-full rounded-xl border px-4 text-base outline-none",
                        "bg-white text-slate-900 placeholder:text-slate-400",
                        cvcError ? "border-red-400 focus:border-red-500" : "border-slate-200 focus:border-slate-400",
                      ].join(" ")}
                    />
                    {cvcError ? <p className="mt-1 text-xs text-red-600">{cvcError}</p> : null}
                  </div>

                  <div>
                    <label htmlFor="expiry" className="block text-sm font-medium text-slate-700">Expiry</label>
                    <input
                      id="expiry"
                      value={expiry}
                      onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                      placeholder="MM/YY"
                      inputMode="numeric"
                      autoComplete="cc-exp"
                      className={[
                        "mt-1 h-12 w-full rounded-xl border px-4 text-base outline-none",
                        "bg-white text-slate-900 placeholder:text-slate-400",
                        expiryError ? "border-red-400 focus:border-red-500" : "border-slate-200 focus:border-slate-400",
                      ].join(" ")}
                    />
                    {expiryError ? <p className="mt-1 text-xs text-red-600">{expiryError}</p> : null}
                  </div>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={!canSubmit}
              className={[
                "h-12 w-full rounded-2xl text-base font-semibold",
                "transition active:scale-[0.99]",
                canSubmit
                  ? "bg-slate-900 text-white hover:bg-slate-800"
                  : "bg-slate-200 text-slate-500 cursor-not-allowed",
              ].join(" ")}
            >
              Submit
            </button>
          </form>
        </main>
      </div>

      <MenuDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />
    </div>
  );
}
