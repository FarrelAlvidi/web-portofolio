import Reveal from "@/components/shared/Reveal";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="bg-[#f2f2f2]">
      <div className="relative py-20 px-6 md:max-w-6xl items-center flex flex-col justify-center mx-auto bg-[#f2f2f2]">
        <div className=" gap-18 lg:gap-72 py-20 justify-center flex flex-col lg:flex-row overflow-hidden">

          {/* <Magnet
            padding={100}
            magnetStrength={10}
            className="pic relative z-20 w-full lg:w-4/12"
          >
            <Image
              src="/assets/farrel.jpg"
              alt="Picture of the author"
              width={600}
              height={1000}
              className="aspect-[3/4] w-full rounded-4xl border border-white p-2 grayscale-100 hover:scale-105 transition-all duration-400 object-cover shadow-lg lg:max-h-[560px]"
              priority={false}
              placeholder="blur"
              blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
            />
          </Magnet> */}
          <div>
            <h2 id="about-heading" className="text-red-800 font-pinyon text-4xl">
              About Me
            </h2>
          </div>
          <Reveal className="relative z-10 flex flex-col gap-y-3 w-full lg:w-1/2">
            <p className="font-zalando text-neutral-800 text-4xl">Farrel Alvidi</p>
            
            {/* Text Gelap */}
            <p lang="id" className="font-zalando text-lg lg:text-xl text-neutral-800 leading-loose">
              Saya mulai dari suka corat-coret desain di <span className="font-bold text-red-900">Figma</span>, lalu jatuh cinta
              sama proses mengubahnya jadi sesuatu yang benar-benar bisa
              disentuh orang di browser. Sekarang saya bekerja di antara dua
              dunia itu — merancang dan membangun sendiri. <br/> <br />
              Berbasis di Bogor,
              saya terbuka untuk kolaborasi jarak jauh dengan studio, startup,
              maupun individu yang butuh partner untuk mewujudkan produk digital
              dari nol.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
