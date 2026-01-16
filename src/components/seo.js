import * as React from "react"
import { Link } from "gatsby"

import Layout from "../components/layout"
import Seo from "../components/seo"

const NotFoundPage = () => {
  return (
    <Layout>
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
        {/* Error Code */}
        <h1 className="text-8xl md:text-9xl font-extrabold text-gray-300">
          404
        </h1>

        {/* Title */}
        <h2 className="text-2xl md:text-4xl font-bold mt-4">
          Page Not Found
        </h2>

        {/* Description */}
        <p className="text-gray-500 mt-2 max-w-md">
          Sorry, the page you’re looking for doesn’t exist or has been moved.
        </p>

        {/* Buttons */}
        <div className="flex gap-4 mt-6">
          <Link
            to="/"
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg transition"
          >
            Go Home
          </Link>

          <Link
            to="/contact"
            className="border border-gray-300 hover:border-gray-400 px-6 py-3 rounded-lg transition"
          >
            Contact Support
          </Link>
        </div>
      </div>
    </Layout>
  )
}

export const Head = () => <Seo title="404 - Page Not Found" />

export default NotFoundPage
