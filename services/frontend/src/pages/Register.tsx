import { Form, useActionData } from "react-router";
import type { AuthActionError } from "../utils/authActionErrors";

export const Register = () => {
  const actionData = useActionData() as AuthActionError | undefined;

  return (
    <div>
      <h1>Register</h1>
      <Form method="post" encType="multipart/form-data">
        <div>
          <label htmlFor="name">Name:</label>
          <input type="text" id="name" name="name" minLength={2} required />
        </div>
        <div>
          <label htmlFor="lastNames">Last names:</label>
          <input type="text" id="lastNames" name="lastNames" minLength={2} required />
        </div>
        <div>
          <label htmlFor="email">Email:</label>
          <input type="email" id="email" name="email" required />
        </div>
        <div>
          <label htmlFor="password">Password:</label>
          <input type="password" id="password" name="password" minLength={8} required />
        </div>
        <div>
          <label htmlFor="avatar">Avatar:</label>
          <input type="file" id="avatar" name="avatar" accept="image/jpeg,image/png,image/webp" required />
        </div>
        <button type="submit">Register</button>
      </Form>

      {actionData?.status === "error" ? <p>{actionData.message}</p> : null}
    </div>
  );
};
