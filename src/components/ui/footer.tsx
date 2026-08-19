export default function Footer() {
    return (
        <section className="bg-gray-900 text-white py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <p className="text-center">
                    &copy; {new Date().getFullYear()} ASC IT Catalog. All rights reserved.
                </p>
            </div>
        </section>
    );
}