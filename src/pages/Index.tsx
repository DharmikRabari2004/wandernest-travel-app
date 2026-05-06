import { useState, useMemo } from "react";
import { Header } from "@/components/Header";
import { PlaceCard } from "@/components/PlaceCard";
import { Filters } from "@/components/Filters";
import { useApp } from "@/context/AppContext";
import { Category, UKCity, Tag } from "@/types";
import { Sparkles, MapPin } from "lucide-react";

const Index = () => {
  const { approvedPlaces, getRecommendations, user } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<Category | "all">("all");
  const [selectedCity, setSelectedCity] = useState<UKCity | "all">("all");
  const [selectedTags, setSelectedTags] = useState<Tag[]>([]);

  const filtered = useMemo(() => {
    return approvedPlaces.filter((p) => {
      if (selectedCategory !== "all" && p.category !== selectedCategory) return false;
      if (selectedCity !== "all" && p.location !== selectedCity) return false;
      if (selectedTags.length > 0 && !selectedTags.some((t) => p.tags?.includes(t))) return false;
      return true;
    });
  }, [approvedPlaces, selectedCategory, selectedCity, selectedTags]);

  const recommendations = useMemo(() => getRecommendations(), [getRecommendations]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8 space-y-10">
        <section className="text-center space-y-3 py-6">
          <h1 className="text-4xl md:text-5xl font-heading text-foreground">
            Discover the UK's <span className="text-primary">hidden gems</span>
          </h1>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Explore parks, cafés, viewpoints and quiet spots across the United Kingdom.
          </p>
        </section>

        {user && recommendations.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-heading">Recommended for you</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {recommendations.map((place) => (
                <PlaceCard key={place.id} place={place} />
              ))}
            </div>
          </section>
        )}

        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-heading">
              All Places
              <span className="text-sm font-body text-muted-foreground ml-2">({filtered.length})</span>
            </h2>
          </div>
          <Filters
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            selectedCity={selectedCity}
            setSelectedCity={setSelectedCity}
            selectedTags={selectedTags}
            setSelectedTags={setSelectedTags}
          />
        </section>

        <section>
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map((place) => (
                <PlaceCard key={place.id} place={place} />
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground py-12">No places found with these filters.</p>
          )}
        </section>
      </main>
      <footer className="bg-nav text-nav-foreground py-6 text-center text-sm opacity-70">
        WanderNest © {new Date().getFullYear()} — Discover the UK
      </footer>
    </div>
  );
};

export default Index;
