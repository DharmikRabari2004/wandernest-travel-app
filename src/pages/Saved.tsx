import { Header } from "@/components/Header";
import { PlaceCard } from "@/components/PlaceCard";
import { useApp } from "@/context/AppContext";
import { Bookmark } from "lucide-react";

const Saved = () => {
  const { savedPlaces, user } = useApp();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-2 mb-6">
          <Bookmark className="h-5 w-5 text-primary" />
          <h1 className="text-3xl font-heading">Saved Places</h1>
        </div>
        {!user ? (
          <p className="text-muted-foreground text-center py-12">Sign in to see your saved places.</p>
        ) : savedPlaces.length === 0 ? (
          <p className="text-muted-foreground text-center py-12">You haven't saved any places yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {savedPlaces.map((place) => (
              <PlaceCard key={place.id} place={place} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Saved;
