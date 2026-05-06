import { MapPin, Compass, PlusCircle, Bookmark, UserCircle, LogOut, User } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { LoginDialog } from "@/components/LoginDialog";
import { NavLink } from "@/components/NavLink";

export const Header = () => {
  const { user, logout } = useApp();
  const [loginOpen, setLoginOpen] = useState(false);

  return (
    <header className="bg-nav text-nav-foreground sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between py-3 px-4">
        <a href="/" className="flex items-center gap-2">
          <MapPin className="h-6 w-6 text-primary" />
          <h1 className="text-xl font-heading tracking-tight">WanderNest</h1>
        </a>

        <nav className="hidden sm:flex items-center gap-1">
          <NavLink href="/" icon={<Compass className="h-4 w-4" />}>Explore</NavLink>
          <NavLink href="/add" icon={<PlusCircle className="h-4 w-4" />}>Add Place</NavLink>
          <NavLink href="/saved" icon={<Bookmark className="h-4 w-4" />}>Saved</NavLink>
          <NavLink href="/profile" icon={<UserCircle className="h-4 w-4" />}>Profile</NavLink>
        </nav>

        <div className="flex items-center gap-2">
          {user ? (
            <>
              <span className="text-sm opacity-80 hidden md:inline">{user.username}</span>
              <Button variant="ghost" size="icon" onClick={logout} className="text-nav-foreground hover:bg-white/10">
                <LogOut className="h-4 w-4" />
              </Button>
            </>
          ) : (
            <Button size="sm" onClick={() => setLoginOpen(true)} className="bg-primary text-primary-foreground hover:bg-primary/90">
              <User className="h-4 w-4 mr-1" /> Sign In
            </Button>
          )}
        </div>
      </div>

      {/* Mobile nav */}
      <nav className="sm:hidden flex items-center justify-around border-t border-white/10 py-2">
        <NavLink href="/" icon={<Compass className="h-4 w-4" />}>Explore</NavLink>
        <NavLink href="/add" icon={<PlusCircle className="h-4 w-4" />}>Add</NavLink>
        <NavLink href="/saved" icon={<Bookmark className="h-4 w-4" />}>Saved</NavLink>
        <NavLink href="/profile" icon={<UserCircle className="h-4 w-4" />}>Profile</NavLink>
      </nav>

      <LoginDialog open={loginOpen} onOpenChange={setLoginOpen} />
    </header>
  );
};
