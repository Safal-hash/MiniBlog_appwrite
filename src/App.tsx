
import "./App.css";
function App() {

  
  return (
    <>
      <h1 className="inline bg-red-400">{import.meta.env.VITE_APPWRITE_URL}</h1>
      <p>
        {import.meta.env.VITE_APPWRITE_PROJECT_ID}
      </p>
    </>
  );
}

export default App;
