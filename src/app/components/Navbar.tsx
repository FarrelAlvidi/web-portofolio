import { MyDock } from "@/components/ui/MyDock";

const Navbar = () => {
  return (
    <nav
      aria-label="Main"
      className="right-scroll-bar-position pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center p-2 sm:bottom-10"
    >
      <div className="pointer-events-auto">
        <MyDock />
      </div>
    </nav>
  );
};

export default Navbar;
