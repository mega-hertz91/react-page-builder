import type { BlockInstance } from "@/types";

export const Cta = ({ heading, emailPlaceholder }: BlockInstance<'cta'>['props']) => {
  return (
    <section className="bg-secondary text-primary py-12 rounded-2xl">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-4">{heading}</h2>
        <form className="flex flex-col sm:flex-row gap-4">
          <input
            type="email"
            placeholder={emailPlaceholder}
            className="grow p-2 border rounded"
          />
          <button
            type="submit"
            className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600 transition-colors"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
};
