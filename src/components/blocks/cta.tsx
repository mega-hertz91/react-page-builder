import type { BlockInstance } from "@/types"

export const Cta = ({
  title,
  description,
}: BlockInstance<"cta">["props"]) => {
  return (
    <section className="relative bg-indigo-700/90 py-28 rounded-2xl group overflow-hidden">
      <div className="relative z-10 mx-auto max-w-screen-xl px-4 md:px-8 md:text-center">
        <div className="max-w-xl md:mx-auto">
          <p className="text-3xl font-semibold text-white sm:text-4xl">
            {title}
          </p>
          <p className="mt-3 text-blue-100">
            {description}
          </p>
        </div>
        <div className="mt-10">
          <a
            href="javascript:void(0)"
            className="inline-block rounded-xl bg-white px-6 py-2 font-medium text-gray-800 duration-150 hover:bg-gray-100 active:bg-gray-200"
          >
            Get started
          </a>
        </div>
      </div>
      <div
        className="absolute top-0 h-full w-full"
        style={{
          background:
            "linear-gradient(268.24deg, rgba(59, 130, 200, 0.76) 50%, rgba(59, 130, 246, 0.545528) 80.61%, rgba(55, 48, 163, 0) 117.35%)",
        }}
      ></div>
    </section>
  )
}
