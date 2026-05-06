import { Heart, Bookmark, MapPin } from "lucide-react";
import { Place } from "@/types";
import { useApp } from "@/context/AppContext";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";

const PLACEHOLDER =
  "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=600&h=400&fit=crop";

const imageOverrides: Record<string, string> = {
  "Roundhay Park":
    "https://images.pexels.com/photos/5922061/pexels-photo-5922061.jpeg",
  "Primrose Hill":
    "https://images.pexels.com/photos/35868027/pexels-photo-35868027.jpeg",
    "Sky Garden":
    "https://images.pexels.com/photos/15314337/pexels-photo-15314337.jpeg"
};

export const PlaceCard = ({ place }: { place: Place }) => {
  const { toggleLike, toggleSave, isLiked, isSaved, user } = useApp();
  const liked = isLiked(place.id);
  const saved = isSaved(place.id);

  const imageSrc = imageOverrides[place.title] || place.image || PLACEHOLDER;

  return (
    <div className="bg-card rounded-lg overflow-hidden border border-border hover:shadow-md transition-shadow">
      <Link to={`/place/${place.id}`}>
        <div className="aspect-[16/10] overflow-hidden">
          <img
            src={imageSrc}
            alt={place.title}
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src = PLACEHOLDER;
            }}
            className="w-full h-full object-cover"
          />
        </div>
      </Link>

      <div className="p-4 space-y-2">
        <Link to={`/place/${place.id}`}>
          <h3 className="font-heading text-lg text-foreground hover:text-primary transition-colors">
            {place.title}
          </h3>
        </Link>

        <div className="flex items-center gap-1 text-sm text-muted-foreground">
          <MapPin className="h-3.5 w-3.5" />
          <span>{place.location}</span>
          <span className="mx-1">·</span>
          <span className="capitalize">{place.category}</span>
        </div>

        <p className="text-sm text-muted-foreground line-clamp-2">
          {place.description}
        </p>

        {place.tags && place.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {place.tags.slice(0, 3).map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="text-xs capitalize"
              >
                {tag}
              </Badge>
            ))}
          </div>
        )}

        {user && (
          <div className="flex gap-2 pt-1">
            <button
              onClick={() => toggleLike(place.id)}
              className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              <Heart
                className={`h-4 w-4 ${
                  liked ? "fill-primary text-primary" : ""
                }`}
              />
              <span>{liked ? "Liked" : "Like"}</span>
            </button>

            <button
              onClick={() => toggleSave(place.id)}
              className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              <Bookmark
                className={`h-4 w-4 ${
                  saved ? "fill-primary text-primary" : ""
                }`}
              />
              <span>{saved ? "Saved" : "Save"}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};