import React from 'react'
import { Link } from 'react-router-dom'


export default function NotFound() {
  return (
    <>

      <section id="404-page" className="bg-white py-16 flex items-center justify-center min-h-screen">
        <div className="mx-auto max-w-screen-lg px-4 md:px-8">
          <div className="grid gap-8 sm:grid-cols-2">
            <div className="flex flex-col items-center justify-center sm:items-start md:py-24 lg:py-32">
              <h1 className="text-4xl font-bold text-primary mb-5">404 - Page Not Found</h1>
              <p className="text-gray-txt mb-5">The page you are looking for might have been removed, renamed, or is temporarily unavailable.</p>
              <a href="/shop" className="bg-primary hover:bg-transparent border border-transparent hover:border-primary text-white hover:text-primary font-semibold px-4 py-2 rounded-full inline-block">Go back</a>
            </div>

            <div className="relative h-80 overflow-hidden rounded-lg bg-gray-100 shadow-lg md:h-auto">
              <img src="/images/404.jpg" alt="Image" className="w-full h-auto" />
            </div>

          </div>
        </div>
      </section>


    </>
  )
}
