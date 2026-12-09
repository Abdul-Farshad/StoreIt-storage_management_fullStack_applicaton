import AuthForm from "@/components/AuthForm";
import React, { Suspense } from "react";

const SignUp = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <AuthForm type="sign-up" />;
    </Suspense>
  );
};

export default SignUp;
