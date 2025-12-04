"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [loanAmount, setLoanAmount] = useState(0);
  const [interestRate, setInterestRate] = useState(0);
  const [loanTerm, setLoanTerm] = useState(0);
  const [emi, setEmi] = useState(0);
  const [totalPayment, setTotalPayment] = useState(0);
  const [totalInterest, setTotalInterest] = useState(0);

  const calculateEmi = () => {
    if (
      loanAmount != Number(loanAmount) ||
      interestRate != Number(interestRate) ||
      loanTerm != Number(loanTerm)
    ) {
      window.alert("must enter integer value");
    }

    const rate = interestRate / (12 * 100);
    const period = loanTerm * 12;

    const emi =
      (loanAmount * rate * Math.pow(1 + rate, period)) /
      (Math.pow(1 + rate, period) - 1);
    setEmi(emi);
    setTotalPayment(emi * period);
    setTotalInterest(emi * period - loanAmount);
  };

  useEffect(() => {
    calculateEmi();
  }, [loanAmount, interestRate, loanTerm]);

  console.log(
    "loanAmount",
    loanAmount,
    "interestRate",
    interestRate,
    "loanTerm",
    loanTerm,
    "emi",
    emi,
    "totalPayment",
    totalPayment,
    "totalInterest",
    totalInterest
  );

  return (
    <div className="flex min-h-screen justify-center bg-zinc-50 font-sans dark:bg-black gap-10">
      <div className="max-w-3xl flex flex-col justify-center gap-5 h-[500px]">
        <div className="w-full">
          <label htmlFor="loan-amount">Loan amount (Rs.)</label>
          <input
            type="number"
            id="load-amount"
            onChange={(e) => setLoanAmount(e.target.value)}
            className="w-full bg-white text-black px-4 py-2"
          />
        </div>
        <div>
          <label htmlFor="interest-rate">Annual interest rate (%)</label>
          <input
            type="number"
            onChange={(e) => setInterestRate(e.target.value)}
            id="interest-rate"
            className="w-full bg-white text-black px-4 py-2"
          />
        </div>
        <div className="w-full">
          <label htmlFor="interest-rate">Loan term (in years)</label>
          <input
            type="number"
            id="interest-rate"
            onChange={(e) => setLoanTerm(e.target.value)}
            className="w-full bg-white text-black px-4 py-2"
          />
        </div>
      </div>
      <div className="max-w-3xl flex flex-col justify-center gap-5 h-[500px]">
        <div className="w-full">
          <label htmlFor="monthly-emi">Monthly EMI payment</label>
          <input
            type="number"
            id="monthly-emi"
            disabled
            value={emi.toFixed(2)}
            className="w-full bg-white text-black px-4 py-2"
          />
        </div>
        <div className="w-full">
          <label htmlFor="total-payment">Total payment amount</label>
          <input
            type="number"
            id="total-payment"
            disabled
            value={totalPayment.toFixed(2)}
            className="w-full bg-white text-black px-4 py-2"
          />
        </div>
        <div className="w-full">
          <label htmlFor="total-interest">Total interest paid</label>
          <input
            type="number"
            id="total-interest"
            disabled
            value={totalInterest.toFixed(2)}
            className="w-full bg-white text-black px-4 py-2"
          />
        </div>
      </div>
    </div>
  );
}
