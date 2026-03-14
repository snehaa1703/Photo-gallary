import { useState, useReducer, useMemo, useEffect, useCallback, memo } from "react";
import { useFetchPhotos } from "../hooks/useFetchPhotos";

const FAVORITES_KEY = "gallery_favs";

//child compnonet
const PhotoCard = memo(({ photo, isLiked, onToggle }) => {
  console.log(`Rendering Card: ${photo.author}`); 
  
  return (
    <div className="bg-white rounded-xl shadow border flex flex-col">
      <img 
        src={`https://picsum.photos/id/${photo.id}/400/400`} 
        className="w-full aspect-square object-cover" 
        alt={photo.author}
      />
      <div className="p-4 flex justify-between items-center">
        <span className="font-bold truncate">{photo.author}</span>
        <button onClick={() => onToggle(photo.id)}>
          {isLiked ? "❤️" : "♡"}
        </button>
      </div>
    </div>
  );
});

// --- PARENT COMPONENT ---
export const Gallery = () => {
  const { photos, loading, error } = useFetchPhotos();
  const [search, setSearch] = useState("");
  const [showOnlyFavs, setShowOnlyFavs] = useState(false);
  
  const [favorites, dispatch] = useReducer((state, action) => {
    switch (action.type) {
      case "TOGGLE_FAV":
        const id = String(action.payload);
        const newState = state.includes(id) ? state.filter((f) => f !== id) : [...state, id];
        localStorage.setItem(FAVORITES_KEY, JSON.stringify(newState));
        return newState;
      case "LOAD_SAVED": return action.payload || [];
      default: return state;
    }
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem(FAVORITES_KEY);
    if (saved) dispatch({ type: "LOAD_SAVED", payload: JSON.parse(saved) });
  }, []);

  //  USECALLBACK
  const handleToggle = useCallback((id) => {
    dispatch({ type: "TOGGLE_FAV", payload: id });
  }, []); // Dispatch never changes, so this function stays frozen forever.

  const filteredPhotos = useMemo(() => {
    return photos.filter((p) => {
      const mach = p.author.toLowerCase().includes(search.toLowerCase());
      const isFav = favorites.includes(String(p.id));
      return showOnlyFavs ? (match && isFav) : match;
    });
  }, [photos, search, favorites, showOnlyFavs]);

  if (loading) return <div className="p-10 text-center">Loading...</div>;

  return (
    <div style={{ width: '100%', maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      <h1 className="text-center text-4xl font-bold mb-8">Photo Gallery</h1>
      
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <input 
          className="flex-grow p-4 border rounded-xl" 
          placeholder="Search authors..." 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '20px' }}>
        {filteredPhotos.map((photo) => (
          <PhotoCard 
            key={photo.id} 
            photo={photo} 
            isLiked={favorites.includes(String(photo.id))} 
            onToggle={handleToggle} // Passing the memoized function here!
          />
        ))}
      </div>
    </div>
  );
};