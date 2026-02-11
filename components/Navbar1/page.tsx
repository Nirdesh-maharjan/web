export default function Navbar() { 
    return (
        <nav className="bg-black   p-6">
            <div className="container mx-auto flex items-center justify-between">
                <div className="text-white text-lg font-bold"><a href="/">Myapp</a></div>
                <div>
                    <a href="/" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-4xl">Home</a>
                    <a href="about" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-extrabold">About</a>
                    <a href="contact" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium">Contact</a>
                    <button className="ml-4 *bg-blue-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded">
                        <a href="/login" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-9xl">Login</a>
                    </button>
                    <button className="ml-4 *bg-green-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded">
                        <a href="/Signup" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-9xl">Sign Up</a>
                    </button>
                </div>
            </div>
        </nav>
    );
}