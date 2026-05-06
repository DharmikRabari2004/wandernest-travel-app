import { useParams, Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { useApp } from "@/context/AppContext";
import { Heart, Bookmark, MapPin, ArrowLeft, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const PLACEHOLDER =
  "https://images.unsplash.com/photo-1574361435965-10615b228eef?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGh5ZGUlMjBwYXJrfGVufDB8fDB8fHww";

const imageOverrides: Record<string, string> = {
  "Roundhay Park":
    "https://images.pexels.com/photos/5922061/pexels-photo-5922061.jpeg",
  "Primrose Hill":
    "https://images.pexels.com/photos/35868027/pexels-photo-35868027.jpeg",
  "Sky Garden":
    "https://images.pexels.com/photos/15314337/pexels-photo-15314337.jpeg"
};

const PlaceDetails = () => {
  const { id } = useParams<{ id: string }>();
  const { getPlaceById, toggleLike, toggleSave, isLiked, isSaved, user } =
    useApp();
  const place = getPlaceById(id || "");

  if (!place) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-16 text-center">
          <p className="text-muted-foreground">Place not found.</p>
          <Link to="/" className="text-primary underline mt-2 inline-block">
            Back to Explore
          </Link>
        </div>
      </div>
    );
  }

  const liked = isLiked(place.id);
  const saved = isSaved(place.id);

  const imageSrc = imageOverrides[place.title] || place.image || PLACEHOLDER;

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8 max-w-3xl">
        <Link
          to="/"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Explore
        </Link>

        <div className="rounded-lg overflow-hidden mb-6">
          <img
            src={imageSrc}
            alt={place.title}
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src = PLACEHOLDER;
            }}
            className="w-full aspect-[16/9] object-cover"
          />
        </div>

        <div className="space-y-4">
          <h1 className="text-3xl font-heading text-foreground">
            {place.title}
          </h1>

          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span>{place.location}</span>
            <span>·</span>
            <Badge variant="secondary" className="capitalize">
              {place.category}
            </Badge>
          </div>

          {place.tags && place.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {place.tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="outline"
                  className="capitalize text-xs"
                >
                  {tag}
                </Badge>
              ))}
            </div>
          )}

          <p className="text-foreground leading-relaxed">
            {place.description}
          </p>

          {place.facilities && place.facilities.length > 0 && (
            <div className="bg-card rounded-lg p-4 border border-border">
              <h3 className="font-heading text-lg mb-2">Facilities</h3>
              <ul className="space-y-1.5">
                {place.facilities.map((f, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-2 text-sm text-muted-foreground"
                  >
                    <CheckCircle className="h-4 w-4 text-primary" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {user && (
            <div className="flex gap-3 pt-2">
              <Button
                variant={liked ? "default" : "outline"}
                onClick={() => toggleLike(place.id)}
              >
                <Heart
                  className={`h-4 w-4 mr-2 ${
                    liked ? "fill-current" : ""
                  }`}
                />
                {liked ? "Liked" : "Like"}
              </Button>

              <Button
                variant={saved ? "default" : "outline"}
                onClick={() => toggleSave(place.id)}
              >
                <Bookmark
                  className={`h-4 w-4 mr-2 ${
                    saved ? "fill-current" : ""
                  }`}
                />
                {saved ? "Saved" : "Save"}
              </Button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default PlaceDetails;