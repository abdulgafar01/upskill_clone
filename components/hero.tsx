import React from 'react'

const Hero = () => {
  return (
     <section className="primary-color min-h-screen flex-col gap-4 px-6 py-20">
        <p className="text-sm font-medium uppercase tracking-[0.25em] text-primary">
          Learn faster
        </p>
        <h1 className="max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
          Build modern skills with practical, guided learning.
        </h1>
        <p className="max-w-xl text-lg text-muted-foreground">
          Discover high-impact courses, stay motivated, and grow your career with a clear path forward.
        </p>
      </section>
  )
}

export default Hero