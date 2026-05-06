import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Category, CATEGORIES, UK_CITIES, UKCity, TAGS, Tag } from "@/types";
import { Badge } from "@/components/ui/badge";

interface FiltersProps {
  selectedCategory: Category | "all";
  setSelectedCategory: (v: Category | "all") => void;
  selectedCity: UKCity | "all";
  setSelectedCity: (v: UKCity | "all") => void;
  selectedTags: Tag[];
  setSelectedTags: (v: Tag[]) => void;
}

export const Filters = ({
  selectedCategory, setSelectedCategory,
  selectedCity, setSelectedCity,
  selectedTags, setSelectedTags,
}: FiltersProps) => {
  const toggleTag = (tag: Tag) => {
    setSelectedTags(
      selectedTags.includes(tag)
        ? selectedTags.filter((t) => t !== tag)
        : [...selectedTags, tag]
    );
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-3">
        <Select value={selectedCategory} onValueChange={(v) => setSelectedCategory(v as Category | "all")}>
          <SelectTrigger className="w-[160px] bg-card">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {CATEGORIES.map((c) => (
              <SelectItem key={c} value={c} className="capitalize">{c}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={selectedCity} onValueChange={(v) => setSelectedCity(v as UKCity | "all")}>
          <SelectTrigger className="w-[160px] bg-card">
            <SelectValue placeholder="City" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Cities</SelectItem>
            {UK_CITIES.map((c) => (
              <SelectItem key={c} value={c}>{c}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-wrap gap-1.5">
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
  );
};
