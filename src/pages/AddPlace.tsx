import { useState } from "react";
import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { useApp } from "@/context/AppContext";
import { CATEGORIES, UK_CITIES, TAGS, Category, UKCity, Tag } from "@/types";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

const FACILITY_OPTIONS = [
  "Parking available", "Cafe nearby", "Toilets available",
  "Pet friendly", "Good for walking", "Wheelchair accessible",
];

const AddPlace = () => {
  const { addPlace, user } = useApp();
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<Category>("park");
  const [location, setLocation] = useState<UKCity>("London");
  const [image, setImage] = useState("");
  const [selectedTags, setSelectedTags] = useState<Tag[]>([]);
  const [selectedFacilities, setSelectedFacilities] = useState<string[]>([]);

  const toggleTag = (tag: Tag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const toggleFacility = (f: string) => {
    setSelectedFacilities((prev) =>
      prev.includes(f) ? prev.filter((x) => x !== f) : [...prev, f]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      toast.error("Please sign in to add a place.");
      return;
    }
    if (!title.trim() || !description.trim()) {
      toast.error("Title and description are required.");
      return;
    }
    addPlace({
      title: title.trim(),
      description: description.trim(),
      category,
      location,
      image: image.trim(),
      tags: selectedTags,
      facilities: selectedFacilities,
    });
    toast.success("Place submitted! It will appear once approved.");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8 max-w-lg">
        <h1 className="text-3xl font-heading mb-6">Add a New Place</h1>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <Label htmlFor="title">Place Name</Label>
            <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Regent's Park" />
          </div>
          <div>
            <Label htmlFor="desc">Description</Label>
            <Textarea id="desc" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="What makes this place special?" rows={4} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Category</Label>
              <Select value={category} onValueChange={(v) => setCategory(v as Category)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {CATEGORIES.map((c) => (
                    <SelectItem key={c} value={c} className="capitalize">{c}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>City</Label>
              <Select value={location} onValueChange={(v) => setLocation(v as UKCity)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {UK_CITIES.map((c) => (
                    <SelectItem key={c} value={c}>{c}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div>
            <Label htmlFor="image">Image URL (optional)</Label>
            <Input id="image" value={image} onChange={(e) => setImage(e.target.value)} placeholder="https://..." />
          </div>
          <div>
            <Label>Tags</Label>
            <div className="flex flex-wrap gap-1.5 mt-1">
              {TAGS.map((tag) => (
                <Badge
                  key={tag}
                  variant={selectedTags.includes(tag) ? "default" : "outline"}
                  className="cursor-pointer capitalize text-xs"
                  onClick={() => toggleTag(tag)}
                >
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
          <div>
            <Label>Facilities</Label>
            <div className="space-y-2 mt-1">
              {FACILITY_OPTIONS.map((f) => (
                <label key={f} className="flex items-center gap-2 text-sm cursor-pointer">
                  <Checkbox
                    checked={selectedFacilities.includes(f)}
                    onCheckedChange={() => toggleFacility(f)}
                  />
                  {f}
                </label>
              ))}
            </div>
          </div>
          <Button type="submit" className="w-full">Submit Place</Button>
          <p className="text-xs text-muted-foreground text-center">Places are reviewed before appearing publicly.</p>
        </form>
      </main>
    </div>
  );
};

export default AddPlace;
