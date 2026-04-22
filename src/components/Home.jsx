import { useNavigate } from "react-router-dom";
import Products from "./Products";

function Home() {
  const navigate = useNavigate();

  const storedUser = JSON.parse(localStorage.getItem("user"));
  console.log(storedUser);
  

  const logout = () => {
    navigate("/");
  };

  const productPage = () => {
    navigate("/products")
  }

  return (
    <div>
      <h1>Welcome to Home Page 🎉</h1>

      <p>Email: {storedUser?.email}</p>
      {/* <p>Password: {storedUser?.password}</p> */}
        <button onClick={productPage}>Shop items</button><br /><br />
      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Home;