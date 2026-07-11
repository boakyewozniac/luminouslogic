import Logo from "./logo";
import FlipLink from "@/components/flip-link";
import { ThemeSwitch } from "@/components/theme-toggle";

const Navbar = () => {
  return (
    <nav>
      <div className="flex items-center gap-5 pb-3 px-4 relative">
        <Logo />
        <div className="hidden lg:flex gap-4">
          <FlipLink href="/featured">Featured</FlipLink>
          <FlipLink href="/portraits">Portraits</FlipLink>
          <FlipLink href="/photo-journalism">Documentary</FlipLink>
           {/*  <FlipLink href="/travel">Street Photography</FlipLink>  */}
       
         {/*  <FlipLink href="/portfolio">Portfolio</FlipLink> */} 
          {/* <FlipLink href="/discover">Discover</FlipLink> */}
          <FlipLink href="/blog">Blog</FlipLink>
          <FlipLink href="/about">About</FlipLink>
        </div>
        <ThemeSwitch />
      </div>
    </nav>
  );
};

export default Navbar;
