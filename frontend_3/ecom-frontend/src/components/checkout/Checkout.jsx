import { Step, StepLabel, Stepper } from "@mui/material";
import React, { useState } from "react";
import AddressInfo from "./AddressInfo";
import PaymentMethod from "./PaymentMethod";
import OrderSummary from "./OrderSummary";
import Payment from "./Payment";

const Checkout = () => {
  const [activeStep, setActiveStep] = useState(0);
  const steps = [
      "Address",
      "Payment Method",
      "Order Summary",
      "Payment"
      ];

  return (
    <div className="py-14 min-h-[calc(100vh-100px)]">
      <Stepper activeStep={activeStep} alternativeLabel>
        {steps.map((label, index) => (
          <Step key={index}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

        <div className="mt-5">
            {activeStep === 0 && <AddressInfo />}
            {activeStep === 1 && <PaymentMethod />}
            {activeStep === 2 && <OrderSummary />}
            {activeStep === 3 && <Payment />}
        </div>

    </div>
  );
};

export default Checkout;
