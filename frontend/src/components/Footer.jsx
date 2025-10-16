function Footer() {
    return (
        <footer className="bg-gradient-to-br from-purple-500 via-purple-400 to-purple-600 text-white shadow-lg">
            <div className="max-w-7xl mx-auto px-4 py-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Logo and Description */}
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center mb-4">
                            <img 
                                src="./cafe.png" 
                                alt="CoffeeJob Logo" 
                                className="h-12 w-auto"
                            />
                            <span className="ml-2 text-2xl font-bold">
                                <span className="text-white">Coffee</span>
                                <span className="text-purple-900">Job</span>
                            </span>
                        </div>
                        <p className="text-sm text-gray-100">
                            Your trusted partner in finding the perfect job 
                            or ideal candidate in a professional environment.
                        </p>
                    </div>

                    {/* Information Sections */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-white mb-3">About Us</h3>
                        <p className="text-sm text-gray-100">
                            CoffeeJob is an innovative recruitment platform, 
                            connecting talents and companies since 2025. Our mission 
                            is to streamline the recruitment process.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-white mb-3">Our Services</h3>
                        <p className="text-sm text-gray-100">
                            • Personalized job search<br />
                            • Verified company profiles<br />
                            • Career guidance<br />
                            • Recruitment support
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-white mb-3">Contact</h3>
                        <p className="text-sm text-gray-100">
                            📍 Nantes, FR<br />
                            📧 contact@coffeejob.com<br />
                            📱 0782345568<br />
                            ⏰ Mon-Fri: 9am-6pm
                        </p>
                    </div>
                </div>

                {/* Divider */}
                <hr className="my-8 border-purple-300/30" />

                {/* Footer Bottom */}
                <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-100">
                    <p>© 2025 CoffeeJob. All rights reserved.</p>
                    <div className="mt-4 md:mt-0">
                        <span className="px-2 hover:text-purple-200 transition-all duration-300">Terms of Use</span>
                        <span className="px-2">•</span>
                        <span className="px-2 hover:text-purple-200 transition-all duration-300">Privacy Policy</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;