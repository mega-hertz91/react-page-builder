import type { BlockInstance } from "@/types";

export const Hero = ({ title, subtitle, buttonText }: BlockInstance<'hero'>['props']) => {
  return (
    <section className="bg-blue-500 text-white py-12 rounded-2xl">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl font-bold mb-4">{title}</h1>
        <p className="text-lg mb-6">{subtitle}</p>
        <button className="bg-white text-blue-500 px-6 py-2 rounded hover:bg-gray-100 transition-colors">
          {buttonText}
        </button>
      </div>
    </section>
  );
};
