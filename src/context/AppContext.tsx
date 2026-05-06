import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
  useCallback,
} from "react";
import { Place, Like, Save, User } from "@/types";
import { INITIAL_PLACES } from "@/data/places";

const API_URL = "http://localhost:5000/api";

interface AppState {
  user: User | null;
  places: Place[];
  likes: Like[];
  saves: Save[];
  login: (username: string, email: string) => void;
  logout: () => void;
  addPlace: (place: Omit<Place, "id" | "status">) => Promise<void>;
  toggleLike: (placeId: string) => void;
  toggleSave: (placeId: string) => void;
  isLiked: (placeId: string) => boolean;
  isSaved: (placeId: string) => boolean;
  getRecommendations: () => Place[];
  approvedPlaces: Place[];
  savedPlaces: Place[];
  likedPlaces: Place[];
  getPlaceById: (id: string) => Place | undefined;
}

const AppContext = createContext<AppState | null>(null);

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be inside AppProvider");
  return ctx;
};

const normalisePlace = (place: any): Place => ({
  ...place,
  id: String(place.id),
  tags: Array.isArray(place.tags) ? place.tags : [],
  facilities: Array.isArray(place.facilities) ? place.facilities : [],
  status: place.status || "approved",
});

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem("wandernest-user");
    return saved ? JSON.parse(saved) : null;
  });

  const [places, setPlaces] = useState<Place[]>([]);
  const [backendRecommendations, setBackendRecommendations] = useState<Place[]>([]);
  const [loadingPlaces, setLoadingPlaces] = useState(true);

  const [likes, setLikes] = useState<Like[]>(() => {
    const saved = localStorage.getItem("wandernest-likes");
    return saved ? JSON.parse(saved) : [];
  });

  const [saves, setSaves] = useState<Save[]>(() => {
    const saved = localStorage.getItem("wandernest-saves");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("wandernest-user", JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem("wandernest-likes", JSON.stringify(likes));
  }, [likes]);

  useEffect(() => {
    localStorage.setItem("wandernest-saves", JSON.stringify(saves));
  }, [saves]);

  useEffect(() => {
    const fetchPlaces = async () => {
      try {
        const response = await fetch(`${API_URL}/places`);

        if (!response.ok) {
          throw new Error("Backend request failed");
        }

        const data = await response.json();
        setPlaces(data.map(normalisePlace));
      } catch (error) {
        console.error("Could not load places from backend:", error);

        // Backup only if backend fails
        setPlaces(INITIAL_PLACES);
      } finally {
        setLoadingPlaces(false);
      }
    };

    fetchPlaces();
  }, []);

  const login = (username: string, email: string) => {
      const newUser = {
        id: `user-${Date.now()}`,
        username,
        email,
      };

      setUser(newUser);

      fetch(`${API_URL}/users`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newUser),
      }).catch((error) => console.error("Error saving user:", error));
    };

  const logout = () => setUser(null);

  const addPlace = async (place: Omit<Place, "id" | "status">) => {
    try {
      const response = await fetch(`${API_URL}/places`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(place),
      });

      if (!response.ok) {
        throw new Error("Failed to submit place");
      }

      alert("Place submitted for review.");
    } catch (error) {
      console.error("Error submitting place:", error);
      alert("Could not submit place. Please try again.");
    }
  };

  const toggleLike = (placeId: string) => {
    if (!user) return;

    setLikes((prev) => {
      const exists = prev.find(
        (l) => l.userId === user.id && l.placeId === placeId
      );

      if (exists) {
      fetch(`${API_URL}/likes`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
      body: JSON.stringify({
          user_id: user.id,
          place_id: Number(placeId),
        }),
      }).catch((error) => console.error("Error removing like:", error));

      return prev.filter(
        (l) => !(l.userId === user.id && l.placeId === placeId)
      );
    }

      fetch(`${API_URL}/likes`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user_id: user.id,
          place_id: Number(placeId),
        }),
      }).catch((error) => console.error("Error saving like:", error));

      return [...prev, { userId: user.id, placeId }];
    });
  };

  const toggleSave = (placeId: string) => {
    if (!user) return;

    setSaves((prev) => {
      const exists = prev.find(
        (s) => s.userId === user.id && s.placeId === placeId
      );

      if (exists) {
        fetch(`${API_URL}/saved`, {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            user_id: user.id,
            place_id: Number(placeId),
          }),
        }).catch((error) => console.error("Error removing saved place:", error));

        return prev.filter(
          (s) => !(s.userId === user.id && s.placeId === placeId)
        );
      }

      fetch(`${API_URL}/saved`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user_id: user.id,
          place_id: Number(placeId),
        }),
      }).catch((error) => console.error("Error saving place:", error));

      return [...prev, { userId: user.id, placeId }];
    });
  };

  const isLiked = (placeId: string) => {
    if (!user) return false;
    return likes.some((l) => l.userId === user.id && l.placeId === placeId);
  };

  const isSaved = (placeId: string) => {
    if (!user) return false;
    return saves.some((s) => s.userId === user.id && s.placeId === placeId);
  };

  const approvedPlaces = places.filter((p) => p.status === "approved");

  const savedPlaces = approvedPlaces.filter((p) =>
    user ? saves.some((s) => s.userId === user.id && s.placeId === p.id) : false
  );

  const likedPlaces = approvedPlaces.filter((p) =>
    user ? likes.some((l) => l.userId === user.id && l.placeId === p.id) : false
  );

  const getPlaceById = (id: string) => places.find((p) => p.id === id);

  useEffect(() => {
  const fetchRecommendations = async () => {
    if (!user) {
      setBackendRecommendations([]);
      return;
    }

    try {
      const response = await fetch(`${API_URL}/recommendations/${user.id}`);

      if (!response.ok) {
        throw new Error("Failed to fetch recommendations");
      }

      const data = await response.json();
      setBackendRecommendations(data.map(normalisePlace));
    } catch (error) {
      console.error("Could not load backend recommendations:", error);
      setBackendRecommendations([]);
    }
  };

    fetchRecommendations();
  }, [user, likes]);

  const getRecommendations = useCallback((): Place[] => {
  if (!user) return approvedPlaces.slice(0, 6);

  if (backendRecommendations.length > 0) {
    return backendRecommendations.slice(0, 6);
  }

  return approvedPlaces.slice(0, 6);
  }, [user, backendRecommendations, approvedPlaces]);

  return (
    <AppContext.Provider
      value={{
        user,
        places,
        likes,
        saves,
        login,
        logout,
        addPlace,
        toggleLike,
        toggleSave,
        isLiked,
        isSaved,
        getRecommendations,
        approvedPlaces,
        savedPlaces,
        likedPlaces,
        getPlaceById,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};