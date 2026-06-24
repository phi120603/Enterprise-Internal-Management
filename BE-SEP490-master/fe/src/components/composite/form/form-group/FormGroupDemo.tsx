import React, { useState } from "react";
import { FormGroup, FORM_GROUP_DIRECTION, FORM_GROUP_GAP } from "./FormGroup";
import { FormField } from "../form-field/FormField";
import { Button, BUTTON_VARIANTS } from "../../button/Button";

export function FormGroupDemo() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [touched, setTouched] = useState({
    email: false,
    password: false,
  });

  const [errors, setErrors] = useState<{
    email?: string;
    password?: string;
  }>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: typeof errors = {};

    if (!email) newErrors.email = "Email is required";
    if (!password) newErrors.password = "Password is required";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setLoading(true);

      // simulate request
      setTimeout(() => {
        console.log("Login submitted:", { email, password });
        setLoading(false);
      }, 1000);
    }
  };

  const emailError =
    touched.email && email.trim() === "" ? "Email is required" : undefined;

  const passwordError =
    touched.password && password.length < 6
      ? "Password must be at least 6 characters"
      : undefined;

  return (
    <form
      onSubmit={handleSubmit}
      style={{ maxWidth: 400, margin: "2rem auto" }}
    >
      <FormGroup
        direction={FORM_GROUP_DIRECTION.Vertical}
        gap={FORM_GROUP_GAP.lg}
        fullWidth
      >
        <FormField
          id="email"
          label="Email"
          placeholder="Enter your email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onBlur={() => setTouched((prev) => ({ ...prev, email: true }))}
          error={emailError}
          message="We will never share your email."
          fullWidth
          required
        />

        <FormField
          id="password"
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onBlur={() => setTouched((prev) => ({ ...prev, password: true }))}
          error={passwordError}
          message="Minimum 6 characters."
          fullWidth
          required
        />

        <Button
          type="submit"
          variant={BUTTON_VARIANTS.primary}
          loading={loading}
        >
          Login
        </Button>
      </FormGroup>
    </form>
  );
}
