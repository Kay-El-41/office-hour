import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword, getAuth } from "firebase/auth";

const Register = () => {
  const auth = getAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();

  // registering is not going to trigger the auth state change
  const handleRegister = async () => {
    try {
      const response = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      // if we have user in response, user creation is successful
      if (response.user) {
        navigate("/");
      }
    } catch {
      console.error("cannot login");
    }
  };

  return (
    <div className="flex flex-col gap-1">
      <input
        type="text"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="bg-gray-500"
      />
      <input
        type="text"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="bg-gray-500"
      />

      <button onClick={handleRegister}>Register</button>
    </div>
  );
};

export default Register;
