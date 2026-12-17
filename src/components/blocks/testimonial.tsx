import type { BlockInstance } from "@/types"

export const Testimonial = ({ title, description, avatar, position, name }:  BlockInstance<"testimonial">["props"]) => {
  return (
    <section className="py-14 bg-secondary sm:py-20 lg:py-32 rounded-2xl">
      <div className="mx-auto max-w-screen-xl px-4 md:px-8">
        <div className="mx-auto max-w-3xl">
          <h3 className="text-primary/60 font-semibold pb-6 text-center">{title}</h3>
          <figure>
            <blockquote>
              <p className="text-center text-xl font-semibold text-gray-800 sm:text-2xl">
                {description}
              </p>
            </blockquote>
            <div className="mt-6 flex items-center justify-center gap-x-4">
              <img
                src={avatar || "https://api.uifaces.co/our-content/donated/xZ4wg2Xj.jpg"}
                className="h-16 w-16 rounded-full"
              />
              <div>
                <span className="block font-semibold text-gray-800">
                  {name || "John Doe"}
                </span>
                <span className="mt-0.5 block text-sm text-gray-600">
                  {position || "CEO, Company"}
                </span>
              </div>
            </div>
          </figure>
        </div>
      </div>
    </section>
  )
}
