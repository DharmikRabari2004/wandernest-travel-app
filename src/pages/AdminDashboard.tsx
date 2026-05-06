import { useEffect, useState } from "react";
import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

type Place = {
  id: number;
  title: string;
  description: string;
  category: string;
  location: string;
  image: string;
  tags: string[];
  facilities: string[];
  status: string;
};

type User = {
  id: string;
  username: string;
  email: string;
  created_at: string;
};

const API_URL = "http://localhost:5000/api";

const AdminDashboard = () => {
  const [approvedPlaces, setApprovedPlaces] = useState<Place[]>([]);
  const [pendingPlaces, setPendingPlaces] = useState<Place[]>([]);
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState<User[]>([]);

  const fetchPlaces = async () => {
    try {
      setLoading(true);

      const approvedResponse = await fetch(`${API_URL}/places`);
      const approvedData = await approvedResponse.json();

      const pendingResponse = await fetch(`${API_URL}/admin/pending-places`);
      const pendingData = await pendingResponse.json();

      const usersResponse = await fetch(`${API_URL}/admin/users`);
      const usersData = await usersResponse.json();

      setUsers(usersData);

      setApprovedPlaces(approvedData);
      setPendingPlaces(pendingData);
    } catch (error) {
      console.error("Error fetching places:", error);
    } finally {
      setLoading(false);
    }
  };

  const approvePlace = async (id: number) => {
    try {
      await fetch(`${API_URL}/admin/places/${id}/approve`, {
        method: "PUT",
      });

      fetchPlaces();
    } catch (error) {
      console.error("Error approving place:", error);
    }
  };

  const deletePlace = async (id: number) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this place?"
    );

    if (!confirmDelete) return;

    try {
      await fetch(`${API_URL}/admin/places/${id}`, {
        method: "DELETE",
      });

      fetchPlaces();
    } catch (error) {
      console.error("Error deleting place:", error);
    }
  };

  useEffect(() => {
    fetchPlaces();
  }, []);

  const PlacesTable = ({
    places,
    showApproveButton = false,
  }: {
    places: Place[];
    showApproveButton?: boolean;
  }) => (
    <div className="overflow-x-auto rounded-lg border border-border bg-card">
      <table className="w-full text-sm">
        <thead className="bg-muted">
          <tr>
            <th className="p-3 text-left">ID</th>
            <th className="p-3 text-left">Image</th>
            <th className="p-3 text-left">Title</th>
            <th className="p-3 text-left">Category</th>
            <th className="p-3 text-left">Location</th>
            <th className="p-3 text-left">Tags</th>
            <th className="p-3 text-left">Status</th>
            <th className="p-3 text-left">Actions</th>
          </tr>
        </thead>

        <tbody>
          {places.length === 0 ? (
            <tr>
              <td className="p-4 text-muted-foreground" colSpan={8}>
                No places found.
              </td>
            </tr>
          ) : (
            places.map((place) => (
              <tr key={place.id} className="border-t border-border">
                <td className="p-3">{place.id}</td>

                <td className="p-3">
                  <img
                    src={place.image}
                    alt={place.title}
                    className="h-14 w-20 object-cover rounded"
                  />
                </td>

                <td className="p-3 font-medium">{place.title}</td>

                <td className="p-3 capitalize">{place.category}</td>

                <td className="p-3">{place.location}</td>

                <td className="p-3">
                  <div className="flex flex-wrap gap-1">
                    {place.tags.slice(0, 3).map((tag) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </td>

                <td className="p-3">
                  <Badge
                    variant={place.status === "approved" ? "default" : "outline"}
                  >
                    {place.status}
                  </Badge>
                </td>

                <td className="p-3">
                  <div className="flex gap-2">
                    {showApproveButton && (
                      <Button size="sm" onClick={() => approvePlace(place.id)}>
                        Approve
                      </Button>
                    )}

                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => deletePlace(place.id)}
                    >
                      Delete
                    </Button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8 space-y-8">
        <div>
          <h1 className="text-3xl font-heading mb-2">Admin Dashboard</h1>
          <p className="text-muted-foreground">
            Review submitted places and manage approved places stored in the
            database.
          </p>
        </div>

        <Button onClick={fetchPlaces}>Refresh</Button>

        {loading ? (
          <p>Loading places...</p>
        ) : (
          <>
            <section>
              <h2 className="text-2xl font-heading mb-3">Pending Places</h2>
              <PlacesTable places={pendingPlaces} showApproveButton />
            </section>

          <section>
          <h2 className="text-2xl font-heading mb-3">Registered Users</h2>

          <div className="overflow-x-auto rounded-lg border border-border bg-card">
            <table className="w-full text-sm">
              <thead className="bg-muted">
                <tr>
                  <th className="p-3 text-left">User ID</th>
                  <th className="p-3 text-left">Username</th>
                  <th className="p-3 text-left">Email</th>
                  <th className="p-3 text-left">Created At</th>
                </tr>
              </thead>

              <tbody>
                {users.length === 0 ? (
                  <tr>
                    <td className="p-4 text-muted-foreground" colSpan={4}>
                      No users found.
                    </td>
                  </tr>
                ) : (
                  users.map((user) => (
                    <tr key={user.id} className="border-t border-border">
                      <td className="p-3">{user.id}</td>
                      <td className="p-3 font-medium">{user.username}</td>
                      <td className="p-3">{user.email}</td>
                      <td className="p-3">{user.created_at}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

            <section>
              <h2 className="text-2xl font-heading mb-3">Approved Places</h2>
              <PlacesTable places={approvedPlaces} />
            </section>
          </>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;