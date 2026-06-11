import React, { forwardRef, useImperativeHandle } from "react";
import ReactDOM from "react-dom";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";

const CheckoutForm = forwardRef(({submit}, ref) => {
  const stripe = useStripe();
  const elements = useElements();

  useImperativeHandle(ref, () => ({
    getAlert() {
      handleSubmit();
    },
  }));

  const handleSubmit = async (event) => {
    // event.preventDefault();
    console.log("event-----", elements);

    if (elements == null) {
      return;
    }

    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: "card",
      card: elements.getElement(CardElement),
    });
    console.log("[PaymentMethod]", paymentMethod);
    submit(paymentMethod);
  };

  return (
    <form onSubmit={handleSubmit}>
      <CardElement />
    </form>
  );
});
export default CheckoutForm;
