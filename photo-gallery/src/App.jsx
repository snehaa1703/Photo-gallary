// src/App.jsx
import { Gallery } from "./components/Gallery";

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-md py-6 mb-4">
        {/* <h1 className="text-center text-3xl font-bold text-gray-800">
          Photo Gallery
        </h1> */}
      </header>

      {/* Gallery */}
      <main className="px-4">
        <Gallery />
      </main>

      {/* Footer */}
      <footer className="text-center text-sm text-gray-500 py-4 mt-8">
        &copy; 2026 Photo Gallery App
      </footer>
    </div>
  );
}

export default App;