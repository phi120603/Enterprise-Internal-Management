import { useState } from "react";
import { FormField } from "./FormField";

export function FormFieldDemo() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [touched, setTouched] = useState({
    email: false,
    password: false,
  });

  const emailError =
    touched.email && email.trim() === "" ? "Email is required" : undefined;

  const passwordError =
    touched.password && password.length < 6
      ? "Password must be at least 6 characters"
      : undefined;

  return (
    <div
      style={{ width: 320, display: "flex", flexDirection: "column", gap: 20 }}
    >
      {/* Email Field */}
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

      {/* Password Field */}
      <FormField
        id="password"
        label="Password"
        placeholder="Enter your password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        onBlur={() => setTouched((prev) => ({ ...prev, password: true }))}
        error={passwordError}
        message="Minimum 6 characters."
        fullWidth
        required
      />
    </div>
  );
}
