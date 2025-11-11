import { useRef } from "react"
import Form from "react-bootstrap/Form";
import { verifyUser } from "../../data/users"
import "./Login.css";

const Login = ({setToken}) => {
    const userRef = useRef()
    const passRef = useRef()
  return (
    <div className="Login-container">
      <Form.Label htmlFor="username">Username</Form.Label>
      <Form.Control
        type="text"
        id="username"
        placeholder="user"
        style={{textAlign: "center"}}
        ref={userRef}
      />
      <Form.Label htmlFor="password">Password</Form.Label>
      <Form.Control
        type="password"
        id="password"
        placeholder="Pass"
        style={{textAlign: "center"}}
        ref={passRef}
      />
      <button className="btn btn-success mt-3" onClick={() => {
        const user = userRef.current.value.trim()
        const pass = passRef.current.value.trim()
        userRef.current.value=""
        passRef.current.value=""
        const userInfo = verifyUser(user,pass)
        if (userInfo === null) {
            alert('wrong username or password')
            userRef.current.focus()
        } else {
            setToken(userInfo.Token)
        }
      }}>Login</button>
    </div>
  );
};

export default Login;
