import { Header } from "@/components/Header";
import { PlaceCard } from "@/components/PlaceCard";
import { useApp } from "@/context/AppContext";
import { UserCircle, Heart } from "lucide-react";

const Profile = () => {
  const { user, likedPlaces } = useApp();

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        {!user ? (
          <p className="text-muted-foreground text-center py-12">
            Sign in to view your profile.
          </p>
        ) : (
          <div className="space-y-8">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 rounded-full bg-primary/20 flex items-center justify-center">
                <UserCircle className="h-10 w-10 text-primary" />
              </div>

              <div>
                <h1 className="text-2xl font-heading">{user.username}</h1>
                <p className="text-sm text-muted-foreground">{user.email}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  User ID: {user.id}
                </p>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-4">
                <Heart className="h-5 w-5 text-primary" />
                <h2 className="text-xl font-heading">
                  Liked Places ({likedPlaces.length})
                </h2>
              </div>

              {likedPlaces.length === 0 ? (
                <p className="text-muted-foreground">
                  You haven't liked any places yet.
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {likedPlaces.map((place) => (
                    <PlaceCard key={place.id} place={place} />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Profile;