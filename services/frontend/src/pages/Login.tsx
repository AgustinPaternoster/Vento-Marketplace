import { Form } from "react-router"
import { ButtonPrimary as Button } from "../components/ButtonPrimary"

export const Login = () => {
  return (
    <div>
      <h1>Te damos la bienvenida</h1>
      <Form method="post">
        <div>
          <label htmlFor="email">Email:</label>
          <input type="email" id="email" name="email" required />
        </div>
        <div>
          <label htmlFor="password">Password:</label>
          <input type="password" id="password" name="password" required />
        </div>
        <Button
          type="submit"
          disabled
          style={{ backgroundColor: "#77ABD9" }}
        >
        Iniciar sesión
        </Button>
      </Form>
    </div>
  )
}
