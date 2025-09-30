import Link from 'next/link'

export default function HomePage() {
  return (
    <main className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8">
          Welcome to Next.js Blog
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-semibold mb-4">User Dashboard</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Access your personal dashboard to create and manage your blog posts.
            </p>
            <Link 
              href="/dashboard" 
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg inline-block"
            >
              Go to Dashboard
            </Link>
          </div>
          
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-semibold mb-4">Admin Panel</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Admin dashboard for managing users, posts, and categories.
            </p>
            <Link 
              href="/admin" 
              className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg inline-block"
            >
              Go to Admin
            </Link>
          </div>
          
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-semibold mb-4">Login</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Sign in to your account or create a new one.
            </p>
            <Link 
              href="/auth/login" 
              className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg inline-block"
            >
              Sign In
            </Link>
          </div>
          
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-semibold mb-4">Blog Posts</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Read the latest blog posts from our community.
            </p>
            <Link 
              href="/posts" 
              className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg inline-block"
            >
              View Posts
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}