const NotFoundPage = () => {
    return (
        <div className="flex items-center justify-center min-h-[60vh]">
            <div className="text-center">
                <h1 className="text-6xl font-bold text-[#1a1a1a] dark:text-white mb-4">404</h1>
                <p className="text-xl text-[#666666] dark:text-gray-400 mb-6">Сторінку не знайдено</p>
                <a 
                    href="/" 
                    className="inline-block px-6 py-3 bg-[#FF6B00] hover:bg-[#e56000] dark:bg-[#FF8533] dark:hover:bg-[#FF6B00] text-white font-semibold rounded-lg transition-colors"
                >
                    Повернутися на головну
                </a>
            </div>
        </div>
    );
}
export default NotFoundPage;