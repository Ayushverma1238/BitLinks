import Image from "next/image";
import Link from "next/link";
const poppins = {
  src: "./fonts/Poppins-ExtraBlod.tff",
  variable: "..font-poppins",
  weight: "100 900",
};

export default function Home() {
  return (
    <main className="bg-purple-100 ">
      <section className="grid grid-cols-2">
        <div className="conatiner flex flex-col gap-4 w-2xl h-[50vh] items-center justify-center mx-auto">
          <p className={`text-2xl font-bold ${poppins.className}`}>
            The Best URL shortner in the Market
          </p>
          <p className="px-25 text-center">
            We are the most straightforward URL shortner in the world. Most of
            the URL shortners will track you or ask you to give your details for
            login. We understand your needs and hence we have created thi URL
            shortner.
          </p>
          <div className="flex gap-5">
            <Link href={"/shorten"}>
              <button
                type="button"
                className="text-white shadow-lg shadow-black p-3 bg-linear-to-r rounded-xl hover:font-bold from-purple-500 to-pink-500 hover:bg-linear-to-l focus:ring-4 focus:outline-none focus:ring-purple-200 dark:focus:ring-purple-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5"
              >
                Try Now
              </button>
            </Link>
            <Link href={"/"}>
              <button
                type="button"
                className="text-white shadow-lg shadow-black p-3 bg-linear-to-r rounded-xl hover:font-bold from-purple-500 to-pink-500 hover:bg-linear-to-l focus:ring-4 focus:outline-none focus:ring-purple-200 dark:focus:ring-purple-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5"
              >
                Github
              </button>
            </Link>
          </div>
        </div>
        <div className="flex px-4 relative">
          <Image
            loading="eager"
           
            src={"/vector.png"}
            fill={true}
            alt="vectorImg"
          />
        </div>
      </section>
    </main>
  );
}
