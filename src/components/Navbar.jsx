const Navbar = () => {
    return (
        <nav className="fixed top-0 left-0 w-full z-50 px-8 py-6 flex items-center justify-between backdrop-blur-md">
            <h1 className="text-sm tracking-[0.4em] uppercase">
                AETHER X
            </h1>

            <button className="text-xs uppercase tracking-[0.3em] text-white/60 hover:text-white transition">
                Pre Order
            </button>
        </nav>
    );
};

export default Navbar;