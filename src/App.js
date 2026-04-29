import NavBar from "./components/NavBar";
import ItemListContainer from "./components/ItemListContainer";
import "./App.css";

function App() {
  return (
    <div>
      <NavBar />
      <ItemListContainer mensaje="Bienvenidos a PetSpa 🐾 - Cuidado y amor para tu mascota" />
    </div>
  );
}

export default App;