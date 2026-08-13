export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Timah Internship Management System
        </h1>
        <p className="text-gray-600 mb-8">
          Sistem Manajemen Magang dan Penelitian - Prototype
        </p>
        <div className="space-y-4">
          <div>
            <a
              href="/admin/login"
              className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              Login Admin
            </a>
          </div>
          <div className="text-sm text-gray-500">
            <p>Demo: admin@timah.demo / admin123</p>
          </div>
        </div>
      </div>
    </div>
  )
}
