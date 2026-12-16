import type { BlockInstance } from "@/types"

export const Hero = ({
  title,
  subtitle,
  buttonText,
}: BlockInstance<"hero">["props"]) => {
  return (
    <section className="mx-auto py-20 px-4 sm:px-8 bg-secondary">
      <div className="space-y-4 text-center max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 md:text-5xl" dangerouslySetInnerHTML={{ __html: title }}/>
        <p className="mx-auto max-w-xl leading-relaxed text-gray-500">
          {subtitle}
        </p>
      </div>
      <div className="mt-12 items-center justify-center space-y-3 sm:flex sm:space-y-0 sm:space-x-6">
        <a
          href="javascript:void(0)"
          className="block w-full rounded-md bg-indigo-600 px-10 py-3.5 text-center text-white shadow-md sm:w-auto"
        >
          {buttonText}
        </a>
        <a
          href="javascript:void(0)"
          className="block w-full rounded-md border px-10 py-3.5 text-center text-gray-500 duration-300 hover:text-indigo-600 hover:shadow sm:w-auto"
        >
          Try it out
        </a>
      </div>
    </section>
  )
}
