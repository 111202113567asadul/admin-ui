import React from "react";
import AuthLayout from "../components/Layouts/AuthLayout";
import FormSignUp from "../components/Fragments/FormSignUp";

function signUp() {
  return (
    <AuthLayout>
      <div className="text-center mt-4 font-bold text-lg text-defaultBlack">
        Create an account
      </div>
      <FormSignUp />
    </AuthLayout>
  );
}

export default signUp;
